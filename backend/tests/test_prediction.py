from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_predict_happy_path():
    payload = {
        "location": "Andheri West",
        "carpet_area_sqft": 1000.0,
        "floor_num": 2,
        "bathroom": 2,
        "balcony": 1,
        "Furnishing": "Furnished",
        "Transaction": "Resale",
        "Ownership": "Freehold",
        "facing": "East"
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "predicted_price" in data
    assert isinstance(data["predicted_price"], float)

def test_predict_invalid_input():
    payload = {
        "location": "Test",
        "carpet_area_sqft": -10.0,
        "floor_num": 1,
        "bathroom": 1,
        "balcony": 0,
        "Furnishing": "Unfurnished",
        "Transaction": "Resale",
        "Ownership": "Freehold",
        "facing": "North"
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 422