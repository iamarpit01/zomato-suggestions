# Phase-Wise Implementation Plan: AI-Powered Restaurant Recommendation System

This implementation plan outlines the phase-by-phase roadmap for building, integrating, and launching the AI-Powered Restaurant Recommendation System. It is divided into 5 distinct phases to ensure step-by-step progress and verification.

---

## Roadmap at a Glance

```mermaid
gantt
    title Project Implementation Timeline
    dateFormat  YYYY-MM-DD
    section Phase 1: Ingestion
    Setup & HF Ingestion           :active, p1, 2026-05-24, 2d
    section Phase 2: Filtering
    Filtering Engine & API         :p2, after p1, 2d
    section Phase 3: LLM
    Prompt Design & LLM Client     :p3, after p2, 2d
    section Phase 4: Frontend
    UI Development & Integration   :p4, after p3, 2d
    section Phase 5: Verification
    Testing, Edge Cases & Tuning   :p5, after p4, 2d
```

---

## Phase 1: Environment Setup & Data Ingestion
**Objective**: Bootstrap the project workspace, download the Hugging Face dataset, clean the data, and store it locally for high-performance querying.

### Tasks
- [ ] **1.1. Project Initialization**
  - Initialize the repository structure (Python or Node setup).
  - Create dependency manifests (`requirements.txt` / `package.json`).
  - Configure environment variable configurations (e.g. `.env.example`).
- [ ] **1.2. Hugging Face Data Fetching**
  - Write a script to fetch `ManikaSaini/zomato-restaurant-recommendation` using the HF Datasets library (or via HTTP requests if in Node).
- [ ] **1.3. Data Preprocessing & Cleaning**
  - Parse and normalize columns:
    * Standardize city names (casing and spacing).
    * Map "Average Cost for two" numeric value to categorical buckets:
      * **Low**: Under ₹500
      * **Medium**: ₹500 - ₹1500
      * **High**: Above ₹1500
    * Format rating scores into floats; drop or impute records with missing values or invalid ratings.
- [ ] **1.4. Storage Caching**
  - Save the preprocessed DataFrame to a clean, local database or file (`/data/restaurants.csv` or a local SQLite file `/data/zomato.db`).

### Verification (Phase 1 Gate)
* Run the ingestion script and check that the local data store is created with normalized fields.
* Verify column types and ensure the dataset can be loaded in less than 500ms.

---

## Phase 2: Core Data Filtering Engine & Backend
**Objective**: Build the backend querying logic to filter candidates down to a subset, and set up the server API routes.

### Tasks
- [ ] **2.1. Filter Logic Implementation**
  - Write the SQL / Pandas query function that accepts:
    * `location` (exact string match)
    * `cuisine` (substring matching against lists)
    * `budget` (categorical mapping matching cost tiers)
    * `min_rating` (filter float value)
  - Limit the output of this query to **10–15 candidate restaurants**, sorted by rating and review count.
- [ ] **2.2. Web Server Setup**
  - Initialize the server (using FastAPI for Python or Express for Node).
  - Expose a `GET /api/options` endpoint to return list of unique Cities and Cuisines for client dropdown UI.
- [ ] **2.3. Filtering Endpoint**
  - Expose a `POST /api/recommend` endpoint that receives user inputs, calls the database filter logic, and returns the list of candidate restaurants.

### Verification (Phase 2 Gate)
* Use Postman, curl, or a simple test script to trigger the `POST /api/recommend` endpoint.
* Verify that it filters correctly and returns standard JSON matching the constraints.

---

## Phase 3: Prompt Engineering & LLM Integration
**Objective**: Design prompt templates, connect to the LLM API, and merge backend candidate data with LLM reasoning.

### Tasks
- [ ] **3.1. API Client Integration**
  - Install the LLM client (e.g., Google Gen AI SDK) and configure API key loading via environment variables.
- [ ] **3.2. Prompt Construction**
  - Draft a system prompt containing:
    * **Role**: Friendly, expert food critic and local guide.
    * **User Context**: Input preferences, specifically the unstructured "additional preferences" (soft constraints).
    * **Data Context**: Markdown/JSON structured list of filtered candidate restaurants from Phase 2.
    * **Constraints**: Instructions to *only* recommend items present in the provided list. No hallucinations of external restaurants.
    * **Formatting Rule**: Output MUST be valid JSON matching a defined schema.
- [ ] **3.3. JSON Parser & Fallback logic**
  - Implement a JSON output parser.
  - Implement a fallback handler: if the LLM fails, times out, or returns invalid JSON, return the top 3-5 candidates from the database query directly, and attach a default explanation (*"Highly-rated candidate matching your basic criteria"*).

### Verification (Phase 3 Gate)
* Run integration tests passing structured restaurant lists + a soft query (e.g. "dog-friendly with rooftop seating").
* Verify the LLM output is successfully parsed as JSON and aligns with the input criteria.

---

## Phase 4: Frontend Development
**Objective**: Build a responsive and visual UI that allows user input and renders the recommendations alongside their AI descriptions.

### Tasks
- [ ] **4.1. Form Layout Design**
  - Implement input fields using options fetched dynamically from `/api/options`:
    * Location select box
    * Cuisine multi-select tags
    * Rating slider
    * Budget selector (Buttons / Radio buttons)
    * Text Area for "Custom Vibes / Notes"
- [ ] **4.2. Results Cards Component**
  - Create cards to display:
    * Restaurant Name
    * Rating (visual stars)
    * Cuisine badges
    * Approximate Cost range
    * **AI Reason Card**: Distinctly styled callout block (e.g., using a light-colored background with an AI spark icon) explaining the recommendation.
- [ ] **4.3. Loading & Error States**
  - Add skeleton screens or spin loaders while waiting for LLM completion.
  - Render readable error alerts if backend connections fail.

### Verification (Phase 4 Gate)
* End-to-end manual test: submit form -> view load animation -> view recommendations -> check responsiveness across different screen sizes.

---

## Phase 5: Verification, Edge Cases & Fine-Tuning
**Objective**: Validate edge-case behaviors, perform speed optimizations, and document usage.

### Tasks
- [ ] **5.1. Edge-Case Resolution**
  - Handle "No Results Found" from Phase 2 filters: if no restaurants match, prompt the user to relax criteria rather than sending empty contexts to the LLM.
  - Test with massive text input in "custom preferences" to prevent prompt injection or token overflows.
- [ ] **5.2. Query Optimization**
  - Implement server-side caching (e.g., caching database filtering & LLM results for identical inputs).
- [ ] **5.3. Documentation & Setup Script**
  - Write a final README documenting the deployment commands, environment setup, and API specifications.
