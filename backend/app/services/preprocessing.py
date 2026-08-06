from pathlib import Path
import json
import pandas as pd

def load_allowed_locations():
    base_dir = Path(__file__).resolve().parent.parent.parent
    possible_paths = [
        base_dir / "app" / "models" / "locations.json",
        base_dir / "app" / "model" / "locations.json",
        base_dir / "models" / "locations.json",
        base_dir / "model" / "locations.json",
    ]
    for path in possible_paths:
        if path.exists():
            with open(path, "r") as f:
                return json.load(f)
    return []

ALLOWED_LOCATIONS = load_allowed_locations()

def preprocess_input(data: dict) -> pd.DataFrame:
    # تحويل الحقول إلى أسماء الأعمدة المتوقعة في نموذج Scikit-Learn
    mapping = {
        "furnishing": "Furnishing",
        "transaction": "Transaction",
        "ownership": "Ownership"
    }
    
    formatted_data = {}
    for k, v in data.items():
        new_key = mapping.get(k, k)
        formatted_data[new_key] = v

    df = pd.DataFrame([formatted_data])
    
    if "location" in df.columns:
        loc_val = df["location"].values[0]
        if ALLOWED_LOCATIONS and loc_val not in ALLOWED_LOCATIONS:
            df["location_grouped"] = "other"
        else:
            df["location_grouped"] = loc_val
        df = df.drop(columns=["location"])
    
    expected_columns = [
        "carpet_area_sqft", 
        "floor_num", 
        "bathroom", 
        "balcony", 
        "location_grouped", 
        "Furnishing", 
        "Transaction", 
        "Ownership", 
        "facing"
    ]
    
    for col in expected_columns:
        if col not in df.columns:
            df[col] = "Unknown" if col in ["Furnishing", "Transaction", "Ownership", "facing", "location_grouped"] else 0

    return df[expected_columns]