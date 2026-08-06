# 🏠 House Price Prediction App

![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=flat-square&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-1.3+-F7931E?style=flat-square&logo=scikit-learn&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

An end-to-end Machine Learning web application designed to predict residential property values in India based on structural features, location, and property specifications. 

The application serves a trained **Scikit-Learn** regression pipeline via a **FastAPI** REST backend, integrated with an interactive **React + TypeScript** frontend interface.

---

## Demo & Screenshots

### Input Form Interface
![Input Form Interface](./assests/form.png.png)

### Valuation Result Display
![Valuation Result Display](./assests/result.png.png)

## 🏗️ Architecture Overview

```text
+-----------------------+        HTTP POST /predict       +-----------------------+
|  React + TS Frontend  |  ---------------------------->  |    FastAPI Backend    |
|   (Vite Port 5173)    |     (JSON Request Payload)      |   (Uvicorn Port 8000) |
|                       |  <----------------------------  |                       |
+-----------------------+  {"predicted_price": 12500000}  +-----------+-----------+
                                                                      |
                                                             Loads Model at Startup
                                                                      |
                                                                      v
                                                            +-------------------+
                                                            | house_price.pkl   |
                                                            | (Scikit-Learn)    |
                                                            +-------------------+
```

---

## 🛠️ Tech Stack

| Domain | Technology | Usage |
| :--- | :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite | Interactive UI, state management, client validation |
| **Routing** | React Router v6 | Page navigation (`/`, `/result`, 404) |
| **HTTP Client** | Axios | Communication with FastAPI server |
| **Backend Framework** | Python 3.11, FastAPI, Uvicorn | Async REST API endpoints (`/health`, `/predict`), CORS setup |
| **Data Validation** | Pydantic v2 | Request/Response schema validation |
| **Machine Learning** | Scikit-Learn, Pandas, NumPy, Joblib | Feature engineering, preprocessing pipeline, model inference |
| **Testing** | Pytest, HTTPX | Backend endpoint and unit test automation |

---

## ⚙️ Environment Variables

### Backend Configuration (`backend/.env`)
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `ALLOWED_ORIGINS` | `http://localhost:5173` | Allowed CORS origins for frontend client |
| `MODEL_PATH` | `app/models/house_price.pkl` | Path to trained Scikit-Learn pipeline |

### Frontend Configuration (`frontend/.env`)
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `http://localhost:8000` | Base URL for FastAPI REST service |

---

## 📁 Repository Structure

```text
house-price-project/
├── notebooks/
│   └── house_price_model.ipynb     # Exploratory Data Analysis, cleaning, training & pipeline export
├── backend/
│   ├── app/
│   │   ├── api/routes/
│   │   │   └── prediction.py       # API Endpoint routing (/health, /predict)
│   │   ├── core/
│   │   │   └── config.py           # Application environment configuration
│   │   ├── schemas/
│   │   │   └── prediction.py       # Pydantic data schemas
│   │   ├── services/
│   │   │   ├── preprocessing.py    # Input DataFrame formatting & categorical mapping
│   │   │   └── inference.py        # Model loading & inference logic
│   │   ├── models/
│   │   │   ├── house_price.pkl     # Exported Scikit-Learn pipeline
│   │   │   └── locations.json      # Unique categorical locations list
│   │   └── main.py                 # FastAPI initialization, lifespan handler & CORS
│   ├── tests/
│   │   └── test_prediction.py      # Automated API unit tests
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── predictionClient.ts # Axios client wrapper
│   │   ├── components/
│   │   │   └── PredictionForm.tsx  # User input form with client-side validation
│   │   ├── data/
│   │   │   └── locations.json      # Dynamic dropdown source options
│   │   ├── pages/
│   │   │   ├── HomePage.tsx        # Main prediction page
│   │   │   ├── ResultPage.tsx      # Valuation output page
│   │   │   └── NotFoundPage.tsx    # Fallback 404 handler
│   │   ├── types/
│   │   │   └── prediction.ts       # TypeScript request/response contracts
│   │   └── App.tsx                 # Client-side router configuration
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

---

## 📊 Dataset & Modeling Pipeline

* **Dataset Source:** [House Price Dataset by Juhi Bhojani (Kaggle)](https://www.kaggle.com/datasets/juhibhojani/house-price)
* **Model Pipeline:** Scikit-Learn `Pipeline` bundling `ColumnTransformer` (imputation, scaling, and one-hot encoding) with a `RandomForestRegressor`.
* **Target Variable:** Trained directly on cleaned property price target (`price_clean`) in INR.

### Model Metrics (Test Set Evaluation)

| Metric | Output Value |
| :--- | :--- |
| **Mean Absolute Error (MAE)** | Reported in `house_price_model.ipynb` |
| **Root Mean Squared Error (RMSE)** | Reported in `house_price_model.ipynb` |
| **R² Score** | Reported in `house_price_model.ipynb` |

---

## 🚀 Setup & Execution Guide

### Prerequisites
* Python 3.11+
* Node.js 18+ & npm
* Git

---

### 1. Dataset Setup
Download `house_prices.csv` from Kaggle and place it inside `notebooks/data/`.

> **Note:** Raw CSV dataset files are excluded from git tracking via `.gitignore`.

---

### 2. Backend Service (FastAPI)

```bash
cd backend

# Create & activate virtual environment
python -m venv .venv

# Windows:
.venv\Scripts\activate
# macOS / Linux:
# source .venv/bin/activate

# Install requirements
pip install -r requirements.txt

# Run pytest suite
python -m pytest

# Launch Uvicorn dev server
uvicorn app.main:app --reload --port 8000
```

* Swagger API Documentation: `http://localhost:8000/docs`

---

### 3. Frontend Web Application (React)

```bash
cd frontend

# Install dependencies
npm install

# Test production build
npm run build

# Start local Vite development server
npm run dev
```

* Web App URL: `http://localhost:5173`

---

## 🔌 API Reference

### GET `/health`
Verifies service availability.

**Response `200 OK`:**
```json
{
  "status": "ok"
}
```

### POST `/predict`
Calculates estimated property valuation.

**cURL Example:**
```bash
curl -X 'POST' \
  'http://localhost:8000/predict' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
  "location": "Andheri West",
  "carpet_area_sqft": 1000,
  "floor_num": 2,
  "bathroom": 2,
  "balcony": 1,
  "furnishing": "Furnished",
  "transaction": "Resale",
  "ownership": "Freehold",
  "facing": "East"
}'
```

**Response `200 OK`:**
```json
{
  "predicted_price": 12500000.0
}
```

---

## 📜 License

Distributed under the MIT License.