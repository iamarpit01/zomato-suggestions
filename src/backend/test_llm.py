import os
import sys

# Ensure project root is in path
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from src.backend.llm_engine import recommend_with_llm, get_fallback_recommendations
import src.backend.llm_engine as le

def test_llm_flow():
    print("=== Testing LLM Recommendation Engine ===")
    
    mock_candidates = [
        {
            "name": "Glen's Bakehouse",
            "city": "Indiranagar",
            "locality": "Indiranagar",
            "cuisines": "bakery, cafe, italian",
            "rating": 4.3,
            "cost": 600.0,
            "cost_bracket": "Medium",
            "votes": 120
        },
        {
            "name": "Toit",
            "city": "Indiranagar",
            "locality": "Indiranagar",
            "cuisines": "italian, continental, american",
            "rating": 4.6,
            "cost": 1500.0,
            "cost_bracket": "Medium",
            "votes": 5500
        },
        {
            "name": "Corner House Ice Cream",
            "city": "Indiranagar",
            "locality": "Indiranagar",
            "cuisines": "desserts, ice cream",
            "rating": 4.5,
            "cost": 250.0,
            "cost_bracket": "Low",
            "votes": 850
        }
    ]

    # Test case 1: Successful recommendation with valid custom notes
    print("Test 1: Running recommendation with notes...")
    user_notes = "Looking for a brewery with outdoor seating to hang out with friends."
    results, is_fallback = recommend_with_llm(mock_candidates, notes=user_notes)
    
    assert len(results) > 0, "No results returned from LLM recommendation"
    expected_fallback = (le.client is None)
    assert is_fallback == expected_fallback, f"Expected is_fallback to be {expected_fallback}, got {is_fallback}"
    print(f"✓ Received {len(results)} recommendations from LLM (is_fallback={is_fallback}).")
    
    # Assert each result has required attributes and specifically "ai_reason"
    for r in results:
        assert "name" in r
        assert "ai_reason" in r
        assert len(r["ai_reason"]) > 0
        print(f"  - Recommended: {r['name']} | Reason: {r['ai_reason']}")

    # Test case 2: Fallback trigger check
    print("\nTest 2: Verifying fallback mechanism...")
    # Trigger fallback by temporarily clearing client and api key
    original_client = le.client
    original_key = le.api_key
    le.client = None
    le.api_key = ""
    
    fallback_results, is_fallback_val = recommend_with_llm(mock_candidates, notes="Quiet cafe")
    
    # Restore client and key
    le.client = original_client
    le.api_key = original_key
    
    assert len(fallback_results) == 3, f"Expected 3 fallback results, got {len(fallback_results)}"
    assert is_fallback_val is True, "Expected is_fallback_val to be True"
    assert fallback_results[0]["name"] == "Toit", "Fallback should preserve rating order (Toit has 4.6)"
    assert "ai_reason" in fallback_results[0]
    assert "Highly-rated" in fallback_results[0]["ai_reason"]
    print("✓ Fallback mechanism executed correctly (Client disabled, returned sorted database results).")

    print("\n✓ LLM Engine verification tests passed successfully!")

if __name__ == "__main__":
    test_llm_flow()
