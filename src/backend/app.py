import os
import sys
from typing import List, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field
from contextlib import asynccontextmanager

# Ensure project root is in path for relative imports
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from src.backend.filter_engine import (
    filter_restaurants,
    get_unique_cities,
    get_unique_cuisines,
    get_data
)
from src.backend.llm_engine import recommend_with_llm

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Pre-load and cache the dataset into memory on startup
    try:
        get_data()
        print("✓ Backend Database Cache Preloaded Successfully.")
    except Exception as e:
        print(f"✗ Failed to pre-load database cache: {e}", file=sys.stderr)
    yield

app = FastAPI(
    title="Zomato AI Recommendation Backend",
    description="Backend API service for filtering and processing restaurant recommendations.",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS for frontend cross-origin requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Models
class RecommendRequest(BaseModel):
    location: str = Field(..., description="Target city / listed-in zone")
    cuisines: Optional[List[str]] = Field(default=None, description="Preferred cuisines list")
    budget: Optional[str] = Field(default=None, description="Budget Tier: Low, Medium, High")
    min_rating: Optional[float] = Field(default=None, ge=0.0, le=5.0, description="Minimum acceptable restaurant rating")
    notes: Optional[str] = Field(default=None, description="Custom soft preference notes for LLM integration")

# API Endpoints
@app.get("/api/options")
def get_filter_options():
    """
    Returns unique lists of cities and cuisines available in the dataset for building the UI inputs.
    """
    try:
        cities = get_unique_cities()
        cuisines = get_unique_cuisines()
        return {
            "cities": cities,
            "cuisines": cuisines
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to load filter options: {str(e)}")

@app.post("/api/recommend")
def recommend_candidates(query: RecommendRequest):
    """
    Executes the hard-filtering engine and runs candidate options through the LLM reasoner.
    """
    try:
        # 1. Hard Filter database candidates
        candidates = filter_restaurants(
            city=query.location,
            cuisines=query.cuisines,
            budget=query.budget,
            min_rating=query.min_rating
        )
        
        # 2. Call the LLM engine to select, rank, and justify matches if candidates exist
        recommendations, is_fallback = recommend_with_llm(candidates, notes=query.notes)
        
        # 3. Create a dynamic human-friendly summary of the search criteria
        cuisine_str = ", ".join(query.cuisines) if query.cuisines else "various cuisines"
        budget_str = f"{query.budget.lower()} budget" if query.budget else "any budget"
        
        # Format candidate count word
        count_word = {1: "One strong", 2: "Two strong", 3: "Three strong", 4: "Four strong", 5: "Five strong"}.get(
            len(recommendations), f"{len(recommendations)} strong"
        )
        
        summary = f"{count_word} {cuisine_str} options in {query.location} within a {budget_str}."
        if query.notes:
            # Limit notes snippet length for readability
            notes_clean = query.notes.strip()
            notes_trunc = (notes_clean[:60] + '...') if len(notes_clean) > 60 else notes_clean
            summary += f" Matches vibes like: \"{notes_trunc}\"."
            
        return {
            "candidates": recommendations,
            "total_matches": len(recommendations),
            "is_fallback": is_fallback,
            "ai_summary": summary
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Recommendation engine error: {str(e)}")

@app.get("/health")
def health_check():
    return {"status": "healthy"}

# Resolve frontend folder path
FRONTEND_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'frontend')

# Serve static asset files (CSS, JS)
app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")

# Serve index.html on root path
@app.get("/")
def read_root():
    index_path = os.path.join(FRONTEND_DIR, 'index.html')
    if os.path.exists(index_path):
        return FileResponse(index_path)
    raise HTTPException(status_code=404, detail="index.html not found in frontend directory")
