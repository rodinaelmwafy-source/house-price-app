from pathlib import Path
import joblib
import pandas as pd

class ModelInference:
    def __init__(self):
        self.model = None

    def find_model_path(self) -> Path:
        base_dir = Path(__file__).resolve().parent.parent.parent
        possible_paths = [
            base_dir / "app" / "models" / "house_price.pkl",
            base_dir / "app" / "model" / "house_price.pkl",
            base_dir / "models" / "house_price.pkl",
            base_dir / "model" / "house_price.pkl",
        ]
        for path in possible_paths:
            if path.exists():
                return path
        raise FileNotFoundError(f"Could not find house_price.pkl in any of: {possible_paths}")

    def load_model(self):
        path = self.find_model_path()
        self.model = joblib.load(path)
        print(f"Model loaded successfully from {path}!")

    def predict(self, df: pd.DataFrame) -> float:
        if self.model is None:
            self.load_model()
        prediction = self.model.predict(df)
        return float(prediction[0])

inference_service = ModelInference()