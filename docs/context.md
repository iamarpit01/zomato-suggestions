# Context: AI-Powered Restaurant Recommendation System (Zomato Case Study)

## 1. Project Overview
The **AI-Powered Restaurant Recommendation System** is an intelligent dining suggestion service inspired by Zomato. The goal of this application is to assist users in discovering the most suitable dining options matching their specific preferences.

To achieve this, the system merges **structured data filtering** with **Large Language Model (LLM) reasoning** to deliver personalized, contextualized, and human-like recommendations.

---

## 2. The Problem We Are Solving
Traditional restaurant search engines often rely strictly on database queries (e.g., matching a cuisine or location filter) and display results based purely on rigid sorting mechanisms (e.g., sorting by average rating or price). While functional, this approach has key limitations:
* **Lack of Personalization**: Every user selecting "Italian" and "Delhi" receives the same list, regardless of whether they want a cozy date night, a kid-friendly family dinner, or a quick budget-friendly bite.
* **Lack of Reasoning**: Users are shown raw ratings and prices but must read through dozens of individual text reviews to understand *why* a restaurant is a good fit.
* **Cognitive Overload**: Sifting through search results can be time-consuming and overwhelming.

By integrating an LLM, this system moves beyond simple filtering. It acts as an **AI concierge** that understands the nuances of user queries, filters candidate restaurants, ranks them intelligently, and provides clear, personalized explanations for its suggestions.

---

## 3. Core Objectives
The system must achieve the following capabilities:
1. **Targeted Ingestion**: Fetch and preprocess restaurant listings from a real-world dataset.
2. **Constraint Validation & Filtering**: Filter the dataset dynamically using hard constraints (location, budget, minimum rating, cuisine).
3. **Cognitive Personalization**: Use prompt engineering to feed matching records into an LLM, allowing the model to rank options and justify its selections.
4. **Intuitive Presentation**: Display recommendations clearly, including name, cuisine, rating, estimated cost, and an AI-generated explanation.

---

## 4. Key Data Source
* **Dataset**: [Hugging Face: Zomato Restaurant Recommendation Dataset](https://huggingface.co/datasets/ManikaSaini/zomato-restaurant-recommendation)
* **Attributes of Interest**:
  * `Restaurant Name`
  * `Location` / `City`
  * `Cuisines`
  * `Average Cost for two` / `Cost Profile`
  * `Aggregate Rating` / `Rating text`
  * `Reviews` / `Key descriptors` (if available, to fuel LLM reasoning)

---

## 5. Input Attributes (User Preferences)
The system collects a mix of structured and unstructured inputs:
* **Location** (e.g., Delhi, Bangalore) — *Hard Constraint*
* **Budget Category** (low, medium, high) — *Mapped to average cost ranges*
* **Cuisine Type** (e.g., Italian, Chinese, North Indian) — *Match indicator*
* **Minimum Rating** (e.g., 3.5+, 4.0+) — *Threshold filter*
* **Additional Preferences** (e.g., "family-friendly", "romantic atmosphere", "rooftop seating", "quick service") — *Soft constraints analyzed by the LLM*

---

## 6. High-Level Workflow
```mermaid
flowchart TD
    A[User Input: Location, Budget, Cuisine, Rating, Custom Notes] --> B[Integration Layer]
    C[(Zomato Dataset)] --> B
    B -->|1. Filter Hard Constraints| D[Candidate Restaurants]
    D -->|2. Inject Candidates & User Context| E[LLM Prompt Builder]
    E --> F[LLM Reasoning Engine]
    F -->|3. Rank & Explain| G[Output Display: Structured UI with AI Explanations]
```

1. **Data Load**: The system ingests and caches the dataset.
2. **Filtering**: The application narrows the search space to a manageable subset using the user's hard criteria.
3. **Prompt Composition**: A prompt containing candidate details, user queries, and ranking guidelines is generated.
4. **LLM Inference**: The LLM processes the candidates, ranks the top suggestions, and outputs a concise justification for each recommendation.
5. **UI Rendering**: The results are presented cleanly to the user.
