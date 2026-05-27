import os
import json
import logging
from typing import List, Dict, Any
from google import genai
from google.genai import types
from google.genai.errors import APIError
from dotenv import load_dotenv

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load environment variables (such as GEMINI_API_KEY)
load_dotenv()

# Check for API key
api_key = os.environ.get("GEMINI_API_KEY")
client = None

if api_key:
    try:
        # Initialize the Google GenAI Client
        client = genai.Client(api_key=api_key)
    except Exception as e:
        logger.error(f"Failed to initialize GenAI Client: {e}")
else:
    logger.warning("GEMINI_API_KEY not found in environment. LLM calls will fail and fallback to database-only sorting.")

def get_fallback_recommendations(candidates: List[Dict[str, Any]], count: int = 3) -> List[Dict[str, Any]]:
    """
    Generates a fallback list of recommendations with default explanations,
    sorted by rating and votes, in case the LLM service is unavailable.
    """
    # Sort candidates by rating (descending) and votes (descending) to ensure top choices are recommended first
    sorted_candidates = sorted(
        candidates, 
        key=lambda x: (float(x.get("rating", 0.0)), int(x.get("votes", 0))), 
        reverse=True
    )
    
    fallback_results = []
    for c in sorted_candidates[:count]:
        fallback_results.append({
            "name": c["name"],
            "city": c["city"],
            "locality": c.get("locality", "Unknown Area"),
            "cuisines": c["cuisines"],
            "rating": c["rating"],
            "cost": c["cost"],
            "cost_bracket": c["cost_bracket"],
            "votes": c["votes"],
            "ai_reason": f"Highly-rated {c['cuisines']} restaurant in {c['city']} matching your selected preferences."
        })
    return fallback_results

def recommend_with_llm(candidates: List[Dict[str, Any]], notes: str = None) -> tuple[List[Dict[str, Any]], bool]:
    """
    Leverages Gemini LLM (gemini-2.5-flash) to rank candidate restaurants and generate custom justifications
    based on user soft preferences. Returns a tuple of (recommendations_list, is_fallback).
    """
    if not candidates:
        return [], False

    # If client is not initialized, skip the LLM call entirely and use fallback
    if not client:
        logger.info("Using database fallback recommendations because GenAI Client is not initialized.")
        return get_fallback_recommendations(candidates), True

    # Format the candidate list into a clean string representation for context injection
    candidates_context = []
    candidates_by_name = {}
    for idx, c in enumerate(candidates):
        c_name_lower = c["name"].lower().strip()
        candidates_by_name[c_name_lower] = c
        candidates_context.append({
            "index": idx + 1,
            "name": c["name"],
            "city": c["city"],
            "locality": c.get("locality", "Unknown Area"),
            "cuisines": c["cuisines"],
            "rating": c["rating"],
            "cost_for_two": c["cost"],
            "budget_tier": c["cost_bracket"]
        })

    # Prepare user query notes
    soft_preferences = notes.strip() if notes else "Provide the overall best dining choices."

    # Construct the System Prompt instructions
    system_prompt = (
        "You are an expert AI restaurant recommendation engine and local foodie guide.\n"
        "You are given a list of candidate restaurants matching basic criteria (location, cuisines, budget) "
        "and a set of custom, unstructured user preferences (soft constraints like vibes, special amenities, or details).\n\n"
        "YOUR TASK:\n"
        "1. Select the top 3-5 restaurants from the candidate list that best match the user's custom preferences.\n"
        "2. Provide a 1-2 sentence friendly explanation (under 'reason') justifying why this choice fits their needs.\n"
        "3. You MUST ONLY recommend restaurants present in the candidates list. Do NOT invent or include external restaurants.\n"
        "4. Your output must be a valid JSON array of objects. Each object must contain exactly two fields:\n"
        "   - 'name': The EXACT string name of the restaurant from the candidate list.\n"
        "   - 'reason': The AI justification for the recommendation.\n\n"
        "Example output structure:\n"
        "[\n"
        "  {\n"
        "    \"name\": \"Glen's Bakehouse\",\n"
        "    \"reason\": \"It features a quiet outdoor patio setting which matches your request for a nice study spot, along with great Italian pastries.\"\n"
        "  }\n"
        "]"
    )

    # User Query Prompt
    user_prompt = (
        f"Candidates List:\n{json.dumps(candidates_context, indent=2)}\n\n"
        f"User Custom Preferences:\n\"{soft_preferences}\"\n\n"
        "Provide your top recommendations in the specified JSON array format."
    )

    try:
        # Call gemini-2.5-flash with structured JSON output configurations
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=[system_prompt, user_prompt],
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
            )
        )
        
        # Parse the JSON response
        llm_recommendations = json.loads(response.text)
        
        if not isinstance(llm_recommendations, list):
            raise ValueError("LLM response did not return a list.")

        # Reconstruct ranked candidates with their AI reasons
        ranked_results = []
        for item in llm_recommendations:
            name_raw = item.get("name")
            reason = item.get("reason", "Highly recommended based on your preferences.")
            
            if not name_raw:
                continue
                
            # Perform case-insensitive matching to find corresponding candidate object
            name_key = name_raw.lower().strip()
            if name_key in candidates_by_name:
                orig = candidates_by_name[name_key]
                ranked_results.append({
                    "name": orig["name"],
                    "city": orig["city"],
                    "locality": orig.get("locality", "Unknown Area"),
                    "cuisines": orig["cuisines"],
                    "rating": orig["rating"],
                    "cost": orig["cost"],
                    "cost_bracket": orig["cost_bracket"],
                    "votes": orig["votes"],
                    "ai_reason": reason
                })
            else:
                logger.warning(f"LLM hallucinated restaurant name: '{name_raw}' (not in candidates list). Skipping.")

        # Fallback if LLM output was empty or invalid after filtering out hallucinated names
        if not ranked_results:
            logger.warning("LLM returned no valid candidate names. Falling back to DB sorting.")
            return get_fallback_recommendations(candidates), True

        return ranked_results, False

    except Exception as e:
        logger.error(f"Error calling LLM or parsing response: {e}. Falling back to database sorting.")
        return get_fallback_recommendations(candidates), True
