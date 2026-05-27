import os
import pandas as pd
import numpy as np

# Resolve path relative to filter_engine.py (src/backend/filter_engine.py -> data/restaurants.csv)
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA_PATH = os.path.join(BASE_DIR, 'data', 'restaurants.csv')

_df = None

def get_data():
    """
    Loads and caches the cleaned restaurant dataset into memory for sub-millisecond filtering.
    """
    global _df
    if _df is None:
        if not os.path.exists(DATA_PATH):
            raise FileNotFoundError(f"Cleaned restaurant dataset not found at {DATA_PATH}. Please run the data ingestion script first.")
        _df = pd.read_csv(DATA_PATH)
        # Parse the cuisines string to list of lowercase words for efficient intersection queries
        _df['cuisines_list'] = _df['cuisines'].fillna('').apply(
            lambda x: [c.strip().lower() for c in x.split(',') if c.strip()]
        )
    return _df

def filter_restaurants(city, cuisines=None, budget=None, min_rating=None, limit=15):
    """
    Filters the dataset based on hard constraints and returns the top ranked restaurants.
    """
    df = get_data()
    
    # 1. Location (city) filter - Exact case-insensitive match
    if city:
        df = df[df['city'].str.lower() == city.lower().strip()]
    
    # 2. Rating filter (rating >= min_rating)
    if min_rating is not None:
        try:
            df = df[df['rating'] >= float(min_rating)]
        except ValueError:
            pass # Ignore invalid float castings
        
    # 3. Budget (cost_bracket) filter - Case-insensitive
    if budget:
        df = df[df['cost_bracket'].str.lower() == budget.lower().strip()]
        
    # 4. Cuisine filter - Match any requested cuisines (OR logic)
    if cuisines:
        if isinstance(cuisines, str):
            cuisines = [cuisines]
        user_cuisines = [c.strip().lower() for c in cuisines if c.strip()]
        if user_cuisines:
            mask = df['cuisines_list'].apply(lambda x: any(c in x for c in user_cuisines))
            df = df[mask]

    # Sort results: rating descending, then reviews/votes count descending
    df_sorted = df.sort_values(by=['rating', 'votes'], ascending=[False, False])
    
    # Limit candidates to optimize token consumption in LLM prompting
    df_limited = df_sorted.head(limit)
    
    # Return structured dict list (drop helper parsing columns)
    output_cols = ['name', 'city', 'locality', 'cuisines', 'rating', 'cost', 'cost_bracket', 'votes']
    return df_limited[output_cols].to_dict(orient='records')

def get_unique_cities():
    """
    Returns a sorted list of all unique cities present in the dataset.
    """
    df = get_data()
    return sorted(df['city'].dropna().unique().tolist())

def get_unique_cuisines():
    """
    Returns a sorted list of all unique individual cuisines present in the dataset.
    """
    df = get_data()
    all_cuisines = set()
    for row in df['cuisines_list']:
        all_cuisines.update(row)
    # Filter out empty or placeholder cuisines
    clean_cuisines = {c.title() for c in all_cuisines if c.strip()}
    return sorted(list(clean_cuisines))
