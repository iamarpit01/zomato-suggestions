import os
import sys
import pandas as pd
import numpy as np
from datasets import load_dataset
from dotenv import load_dotenv

# Load env variables
load_dotenv()

def clean_rating(val):
    if pd.isna(val):
        return np.nan
    val_str = str(val).strip()
    if val_str == 'NEW' or val_str == '-' or val_str == '':
        return np.nan
    # Handles "4.1/5" format
    if '/' in val_str:
        val_str = val_str.split('/')[0].strip()
    try:
        return float(val_str)
    except ValueError:
        return np.nan

def clean_cost(val):
    if pd.isna(val):
        return np.nan
    val_str = str(val).replace(',', '').strip()
    try:
        return float(val_str)
    except ValueError:
        return np.nan

def assign_cost_bracket(cost):
    if pd.isna(cost):
        return 'unknown'
    if cost < 500:
        return 'Low'
    elif cost <= 1500:
        return 'Medium'
    else:
        return 'High'

def main():
    print("=== Step 1.2: Hugging Face Data Fetching ===")
    dataset_name = "ManikaSaini/zomato-restaurant-recommendation"
    print(f"Loading dataset: {dataset_name}")
    try:
        dataset = load_dataset(dataset_name)
        # Use first split available (typically 'train')
        split = list(dataset.keys())[0]
        print(f"Using split: {split}")
        df = dataset[split].to_pandas()
    except Exception as e:
        print(f"Error fetching dataset from Hugging Face: {e}")
        print("Please check your internet connection or HF_TOKEN.")
        sys.exit(1)

    print(f"Loaded raw data. Shape: {df.shape}")
    
    # Print sample column names for debugging
    print("Raw columns found:", list(df.columns))

    # Dynamic Column Mapping
    col_mapping = {}
    for col in df.columns:
        col_lower = col.lower().strip()
        if col_lower in ['name', 'restaurant name', 'restaurant_name']:
            col_mapping[col] = 'name'
        elif col_lower in ['listed_in(city)', 'city']:
            col_mapping[col] = 'city'
        elif col_lower in ['location', 'locality', 'place_name']:
            col_mapping[col] = 'locality'
        elif col_lower in ['cuisines', 'cuisine']:
            col_mapping[col] = 'cuisines'
        elif col_lower in ['rate', 'rating', 'aggregate rating', 'aggregate_rating', 'dining_rating', 'rating_value']:
            col_mapping[col] = 'rating'
        elif col_lower in ['approx_cost(for two people)', 'cost', 'average cost for two', 'approx_cost', 'average_cost_for_two']:
            col_mapping[col] = 'cost'
        elif col_lower in ['votes', 'dining_votes', 'review_count']:
            col_mapping[col] = 'votes'

    # Fallback mappings if strict match not found
    required_fields = ['name', 'city', 'cuisines', 'rating', 'cost', 'locality']
    
    # If not mapped, look for partial matches
    mapped_target_cols = list(col_mapping.values())
    for target in required_fields:
        if target not in mapped_target_cols:
            for col in df.columns:
                if col not in col_mapping:
                    if target in col.lower():
                        col_mapping[col] = target
                        break

    print("Resolved Column Mapping:")
    for k, v in col_mapping.items():
        print(f"  '{k}' -> '{v}'")

    # Rename columns using the mapping
    df = df.rename(columns=col_mapping)

    # Ensure required target columns are present
    for col in required_fields:
        if col not in df.columns:
            print(f"Warning: Required column '{col}' could not be identified in the dataset. Creating empty column.")
            df[col] = np.nan

    print("\n=== Step 1.3: Data Preprocessing & Cleaning ===")
    
    # Clean Restaurant Names
    df['name'] = df['name'].fillna('Unknown Restaurant').astype(str).str.strip()

    # Clean City
    df['city'] = df['city'].fillna('Unknown City').astype(str).str.strip().str.title()

    # Clean Locality
    if 'locality' in df.columns:
        df['locality'] = df['locality'].fillna('Unknown Locality').astype(str).str.strip().str.title()
    else:
        df['locality'] = 'Unknown Locality'

    # Clean Cuisines
    df['cuisines'] = df['cuisines'].fillna('unknown').astype(str)
    # Standardize list separator as comma
    df['cuisines'] = df['cuisines'].apply(
        lambda x: ", ".join([c.strip().lower() for c in x.replace('|', ',').replace(';', ',').split(',') if c.strip()])
    )

    # Clean Rating
    df['rating'] = df['rating'].apply(clean_rating)
    # Default null ratings to 0.0 or average rating if filtering requires float
    df['rating'] = df['rating'].fillna(0.0)

    # Clean Cost
    df['cost'] = df['cost'].apply(clean_cost)
    
    # Clean Votes (if present)
    if 'votes' in df.columns:
        df['votes'] = pd.to_numeric(df['votes'], errors='coerce').fillna(0).astype(int)
    else:
        df['votes'] = 0

    # Categorize average cost for two into budget brackets
    df['cost_bracket'] = df['cost'].apply(assign_cost_bracket)

    # Drop duplicates
    initial_len = len(df)
    df = df.drop_duplicates(subset=['name', 'city', 'cuisines', 'cost'])
    print(f"Dropped {initial_len - len(df)} duplicates. Remaining records: {len(df)}")

    # Keep only the necessary columns to optimize file size and load time
    keep_cols = ['name', 'city', 'locality', 'cuisines', 'rating', 'cost', 'cost_bracket', 'votes']
    df = df[keep_cols]

    # Step 1.4: Storage Caching
    os.makedirs('data', exist_ok=True)
    cache_path = os.path.join('data', 'restaurants.csv')
    df.to_csv(cache_path, index=False)
    print(f"\n=== Step 1.4: Cached preprocessed data to {cache_path} ===")
    
    # Print Dataset Stats
    print("\nPreprocessed Dataset Statistics:")
    print(f"Total Restaurants: {len(df)}")
    print(f"Unique Cities: {df['city'].nunique()}")
    print("Unique Cities list:", df['city'].unique()[:10], "...")
    print(f"Budget Brackets breakdown:\n{df['cost_bracket'].value_counts()}")
    print(f"Average Restaurant Rating: {df['rating'].mean():.2f}")

if __name__ == '__main__':
    main()
