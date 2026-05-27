import os
import sys
# pyrefly: ignore [missing-import]
from fastapi.testclient import TestClient

# Add project root to sys.path
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from src.backend.app import app

def test_backend_api():
    print("=== Testing FastAPI Backend API ===")
    client = TestClient(app)
    
    # 1. Health check
    print("Testing GET /health...")
    resp = client.get("/health")
    assert resp.status_code == 200, f"Health check failed: {resp.text}"
    assert resp.json() == {"status": "healthy"}
    print("✓ Health Check Passed.")

    # 2. Get options
    print("Testing GET /api/options...")
    resp = client.get("/api/options")
    assert resp.status_code == 200, f"Options endpoint failed: {resp.text}"
    data = resp.json()
    assert "cities" in data, "Response missing 'cities'"
    assert "cuisines" in data, "Response missing 'cuisines'"
    assert isinstance(data["cities"], list), "'cities' is not a list"
    assert isinstance(data["cuisines"], list), "'cuisines' is not a list"
    assert len(data["cities"]) > 0, "'cities' list is empty"
    assert len(data["cuisines"]) > 0, "'cuisines' list is empty"
    print(f"✓ Options check passed. Found {len(data['cities'])} cities, {len(data['cuisines'])} cuisines.")

    # 3. Recommend query (filtering check)
    print("Testing POST /api/recommend...")
    payload = {
        "location": "Banashankari",
        "cuisines": ["Chinese"],
        "budget": "Medium",
        "min_rating": 4.0
    }
    resp = client.post("/api/recommend", json=payload)
    assert resp.status_code == 200, f"Recommend query failed: {resp.text}"
    res_data = resp.json()
    assert "candidates" in res_data, "Response missing 'candidates'"
    assert "total_matches" in res_data, "Response missing 'total_matches'"
    assert "is_fallback" in res_data, "Response missing 'is_fallback'"
    assert "ai_summary" in res_data, "Response missing 'ai_summary'"
    
    candidates = res_data["candidates"]
    print(f"✓ Recommendation query returned {len(candidates)} candidates. Fallback status: {res_data['is_fallback']}.")
    
    # Check that constraints are satisfied
    for idx, c in enumerate(candidates):
        # City constraint
        assert c["city"].lower() == "banashankari", f"Candidate {idx} city is {c['city']}, expected Banashankari"
        
        # Rating constraint
        assert c["rating"] >= 4.0, f"Candidate {idx} rating is {c['rating']}, expected >= 4.0"
        
        # Budget constraint
        assert c["cost_bracket"].lower() == "medium", f"Candidate {idx} budget is {c['cost_bracket']}, expected Medium"
        
        # Cuisine constraint
        c_cuisines = [cuis.strip().lower() for cuis in c["cuisines"].split(",")]
        assert "chinese" in c_cuisines, f"Candidate {idx} cuisines list {c_cuisines} does not contain 'chinese'"
        
        # AI Reason constraint (Phase 3)
        assert "ai_reason" in c, f"Candidate {idx} is missing 'ai_reason'"
        assert len(c["ai_reason"]) > 0, f"Candidate {idx} 'ai_reason' is empty"
        
    print("✓ Filter Assertions and AI Reason check Passed.")

    # 4. Limit check
    print("Testing candidate list limits...")
    payload_broad = {
        "location": "Btm",
        "min_rating": 0.0
    }
    resp = client.post("/api/recommend", json=payload_broad)
    assert resp.status_code == 200
    candidates_broad = resp.json()["candidates"]
    assert len(candidates_broad) <= 15, f"Candidate count {len(candidates_broad)} exceeded limit of 15"
    print(f"✓ Limit Check Passed: returned {len(candidates_broad)} entries (<= 15).")

    print("\n✓ API Verification Successful! Phase 3 Gate Passed.")

if __name__ == "__main__":
    test_backend_api()
