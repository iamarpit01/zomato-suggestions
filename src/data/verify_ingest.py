import os
import sys
import time
import pandas as pd

def main():
    print("=== Phase 1 Verification ===")
    cache_path = os.path.join('data', 'restaurants.csv')
    
    if not os.path.exists(cache_path):
        print(f"Error: Cache file not found at {cache_path}.")
        print("Please run `src/data/ingest.py` first.")
        sys.exit(1)

    # 1. Performance check (must load in less than 500ms)
    start_time = time.time()
    try:
        df = pd.read_csv(cache_path)
    except Exception as e:
        print(f"Error reading CSV cache: {e}")
        sys.exit(1)
    end_time = time.time()
    load_duration_ms = (end_time - start_time) * 1000
    
    print(f"File loaded successfully in {load_duration_ms:.2f}ms.")
    if load_duration_ms < 500:
        print("✓ Performance Check: Loaded in under 500ms.")
    else:
        print("✗ Performance Check Warning: Load took longer than 500ms.")

    # 2. Schema check
    required_cols = {'name', 'city', 'locality', 'cuisines', 'rating', 'cost', 'cost_bracket'}
    cols_found = set(df.columns)
    missing_cols = required_cols - cols_found
    
    if missing_cols:
        print(f"✗ Schema Check Failed: Missing required columns {missing_cols}")
        sys.exit(1)
    else:
        print("✓ Schema Check Passed: All required columns present.")

    # 3. Data type and value range check
    errors = 0

    # Rating range check (0.0 to 5.0)
    invalid_ratings = df[(df['rating'] < 0.0) | (df['rating'] > 5.0)]
    if not invalid_ratings.empty:
        print(f"✗ Data Check: Found {len(invalid_ratings)} records with ratings outside 0.0-5.0 range.")
        errors += 1
    else:
        print("✓ Data Check: All ratings within valid 0.0-5.0 range.")

    # Budget brackets check
    valid_brackets = {'Low', 'Medium', 'High', 'unknown'}
    found_brackets = set(df['cost_bracket'].unique())
    invalid_brackets = found_brackets - valid_brackets
    if invalid_brackets:
        print(f"✗ Data Check: Found invalid cost_brackets {invalid_brackets}.")
        errors += 1
    else:
        print("✓ Data Check: All cost brackets map to known categories (Low, Medium, High, unknown).")

    # Name and city empty check
    empty_names = df[df['name'].isna() | (df['name'] == '')]
    empty_cities = df[df['city'].isna() | (df['city'] == '')]
    if not empty_names.empty or not empty_cities.empty:
        print(f"✗ Data Check: Found empty names ({len(empty_names)}) or cities ({len(empty_cities)}).")
        errors += 1
    else:
        print("✓ Data Check: No empty names or cities found.")

    if errors > 0:
        print("\n✗ Verification Failed with errors.")
        sys.exit(1)
    else:
        print("\n✓ Verification Successful! Phase 1 Gate Passed.")
        
        # Display some info
        print(f"Total entries verified: {len(df)}")
        print("\nSample Data:")
        print(df[['name', 'city', 'locality', 'rating', 'cost_bracket', 'cuisines']].head(3))

if __name__ == '__main__':
    main()
