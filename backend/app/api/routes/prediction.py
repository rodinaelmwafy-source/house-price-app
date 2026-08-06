from fastapi import APIRouter, HTTPException
from app.schemas.prediction import PredictionRequest, PredictionResponse
from app.services.preprocessing import preprocess_input
from app.services.inference import inference_service

router = APIRouter()

@router.get("/health")
def health_check():
    return {"status": "ok"}

@router.post("/predict", response_model=PredictionResponse)
def predict_price(request: PredictionRequest):
    try:
        input_df = preprocess_input(request.model_dump())
        predicted_price = inference_service.predict(input_df)
        return PredictionResponse(predicted_price=predicted_price)
    except Exception as e:
        print(f"Prediction Error: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))