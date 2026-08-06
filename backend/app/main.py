from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.api.routes import prediction
from app.core.config import settings
from app.services.inference import inference_service

@asynccontextmanager
async def lifespan(app: FastAPI):
    inference_service.load_model()
    yield

app = FastAPI(
    title=settings.PROJECT_NAME,
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(prediction.router)

@app.get("/")
def root():
    return {"message": "House Price Prediction API is running"}