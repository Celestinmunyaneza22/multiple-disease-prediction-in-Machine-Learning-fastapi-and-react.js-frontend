from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware
from fastapi import HTTPException

# Initialize FastAPI app
app = FastAPI(title="Disease Prediction API")

# Load trained model, scaler, and encoder
model = joblib.load("disease_model.pkl")
scaler = joblib.load("scaler.pkl")
label_encoder = joblib.load("label_encoder.pkl")

# Allow frontend to access API (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change "*" to your frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add a dictionary of advices for diseases
from disease_data import disease_advice

@app.get("/symptoms")
def get_symptoms():
    return {"symptoms": list(scaler.feature_names_in_)}

class Symptoms(BaseModel):
    symptoms: list[str]  # List of selected symptom names

@app.post("/predict")
def predict_disease(data: Symptoms):
    selected_symptoms = data.symptoms

    # Validate symptoms
    all_symptoms = list(scaler.feature_names_in_)
    invalid = [s for s in selected_symptoms if s not in all_symptoms]
    if invalid:
        raise HTTPException(status_code=400, detail=f"Invalid symptoms: {invalid}")

    # Create binary feature vector with correct order
    input_vector = [1 if symptom in selected_symptoms else 0 for symptom in all_symptoms]
    
    # Convert to DataFrame with correct columns in order
    X_input = pd.DataFrame([input_vector], columns=all_symptoms)

    # Scale features
    X_scaled = scaler.transform(X_input)

    # Predict disease
    y_pred = model.predict(X_scaled)
    predicted_disease = label_encoder.inverse_transform(y_pred)[0]

    # Get advice if available
    advice = disease_advice.get(
        predicted_disease,
        "Consult a healthcare provider for proper diagnosis and treatment."
    )

    return {
        "predicted_disease": predicted_disease,
        "advice": advice
    }