# System Architecture: AI-Powered Restaurant Recommendation System

This document outlines the detailed system architecture, component design, data flow, and technology choices for the AI-Powered Restaurant Recommendation System.

---

## 1. Architectural Overview
The system is built on a **Layered Architecture** designed to separate data management, query filtering, intelligence reasoning, and presentation.

By applying **hybrid filtering** (hard constraints filtered via standard database/memory queries, soft constraints resolved by LLM reasoning), we optimize API costs, latency, and recommendation quality.

```mermaid
graph TD
    subgraph Client Layer (Presentation)
        UI[User Interface / Web Client]
    end

    subgraph Orchestration Layer (Backend)
        Controller[Recommendation Controller]
        FilterEngine[Data Filtering Engine]
        PromptBuilder[Prompt Composer]
        LLMClient[LLM Integration Client]
    end

    subgraph Data Layer (Storage & Ingestion)
        DataIngest[Data Ingestion Pipeline]
        HF[(Hugging Face Dataset)]
        Cache[(Local CSV/SQLite Store)]
    end

    %% Interactions
    UI -->|1. Submit User Preferences| Controller
    Controller -->|2. Request Filtered Candidates| FilterEngine
    DataIngest -->|Download & Clean| HF
    DataIngest -->|Write Cache| Cache
    FilterEngine -->|Query Data| Cache
    FilterEngine -->|3. Return Candidates [N <= 15]| Controller
    Controller -->|4. Construct Prompt| PromptBuilder
    PromptBuilder -->|5. Structured Prompt| LLMClient
    LLMClient -->|6. Call LLM API| LLM[Large Language Model]
    LLM -->|7. Structured Response| LLMClient
    LLMClient -->|8. Parsed Output| Controller
    Controller -->|9. Render Results| UI
```

---

## 2. Key Components

### A. Client Layer (Presentation)
Responsible for user interaction and visualization.
* **Input Forms**: Dynamic inputs for:
  * Location (Dropdown / Auto-suggest based on dataset coordinates/cities).
  * Cuisine (Multi-select).
  * Budget (Tiered: Low, Medium, High).
  * Minimum Rating (Slider/Rating selector).
  * Unstructured Preferences (Free text box for custom queries, e.g., "quiet, good for reading", "rooftop with live music").
* **Output View**: Displays the ranked recommendations with visual cards containing restaurant details, alongside an accordion or highlight section showing the **AI justification**.

### B. Orchestration Layer (Backend Engine)
* **Recommendation Controller**: Orchestrates the API requests, input validation, and component execution.
* **Data Filtering Engine**: 
  * Parses user preferences (budget, rating, cuisine, location).
  * Executes a fast query (using Pandas/DuckDB/SQL) against the local store.
  * Sorts by high-level attributes (e.g., ratings/reviews count) to extract the **top N candidate restaurants** (typically 10-15) for context injection. This protects against LLM token limits and decreases latency.
* **Prompt Composer (Prompt Builder)**:
  * Formats candidate restaurant objects into clean JSON or CSV blocks.
  * Formats the user's custom/soft preferences.
  * Combines them with system instructions (persona, output structure rules, constraint-matching logic) into a unified LLM prompt.
* **LLM Integration Client**:
  * Manages connections, retries, and rate limits to the LLM provider (e.g., Google Gemini, OpenAI).
  * Enforces structured JSON output schema from the LLM.
  * Parses the raw model response.

### C. Data Layer
* **Data Ingestion Pipeline**: 
  * Connects to Hugging Face: `ManikaSaini/zomato-restaurant-recommendation`.
  * Normalizes price fields (e.g., converting "Average Cost for two" into budget brackets: Low, Medium, High).
  * Standardizes text fields (casing, null removals, splitting multi-cuisines).
  * Saves the preprocessed dataset locally to avoid redundant API downloads.
* **Local Cache**: A local CSV, JSON file, or SQLite database indexing key fields (`city`, `cuisine`, `cost`, `rating`).

---

## 3. Data Flow and API Lifecycle

### Step 1: Pre-processing & Caching (Bootstrapping)
During application startup or deployment:
1. `Data Ingest` downloads the Hugging Face dataset.
2. Cleans columns: standardizes nulls, filters out non-restaurant data, parses geographic coordinates, and formats budget values.
3. Saves a optimized version into `/data/restaurants.csv` or `sqlite`.

### Step 2: Request Flow
1. User requests suggestions:
   ```json
   {
     "location": "Bangalore",
     "budget": "Medium",
     "cuisine": ["Italian", "Continental"],
     "min_rating": 4.0,
     "notes": "Looking for outdoor seating and a quiet workspace."
   }
   ```
2. The **Data Filtering Engine** queries the database:
   ```sql
   SELECT * FROM restaurants 
   WHERE city = 'Bangalore' 
     AND rating >= 4.0 
     AND (cuisine LIKE '%Italian%' OR cuisine LIKE '%Continental%')
     AND cost_bracket = 'Medium'
   ORDER BY rating DESC, review_count DESC 
   LIMIT 15;
   ```
3. The **Prompt Composer** maps the 15 records into an LLM context:
   ```yaml
   Candidate List:
   1. Name: Toit | Rating: 4.6 | Cost: Medium | Features: Microbrewery, Outdoor Seating
   2. Name: Glen's Bakehouse | Rating: 4.3 | Cost: Medium | Features: Cafe, Bakery, Patio
   ...
   ```
4. The system sends the prompt to the LLM instructing it to select the **top 3-5 restaurants** that best match the soft query ("outdoor seating and a quiet workspace") and output JSON:
   ```json
   [
     {
       "restaurant_name": "Glen's Bakehouse",
       "rank": 1,
       "reason": "It offers a quiet patio setting suitable for working, along with a solid selection of Italian cafe items matching your cuisine choice."
     }
   ]
   ```
5. The frontend merges the LLM JSON response with the static dataset parameters (ratings, cost, location address) and displays the rich cards to the user.

---

## 4. Technology Stack Options

### Option A: Python-centric (Recommended for rapid prototypes)
* **Frontend**: Streamlit / Gradio
* **Backend**: FastAPI / Python 3.10+
* **Data Processing**: Pandas or DuckDB
* **LLM Engine**: `google-generativeai` SDK (Gemini) or `langchain-core`

### Option B: JavaScript/TypeScript Stack
* **Frontend**: React.js / Next.js / Vite
* **Backend**: Node.js (Express or Next.js API Routes)
* **Data Processing**: Danfo.js / PapaParse (if CSV) or Prisma + SQLite
* **LLM Engine**: `@google/generative-ai` SDK or `langchain`

---

## 5. Security & Performance Considerations

* **API Key Management**: Store API keys (`GEMINI_API_KEY` or `OPENAI_API_KEY`) securely via `.env` files. Never hardcode keys in client-side code.
* **Token Management**: Strict filtering of candidate lists (e.g., limit candidates to $\le 15$ restaurants) guarantees prompts fit well within token limits and minimizes inference cost.
* **Fallback Mechanisms**: If the LLM call fails, has a timeout, or returns malformed JSON, the backend must gracefully degrade and return the top 5 candidates based on database ratings alone, with a placeholder message (e.g., *"Recommendations sorted by rating; AI reasoning temporarily offline"*).
* **Caching Queries**: Cache identical filtered candidate runs so that repeated searches with the same parameters do not re-trigger external LLM API calls.
