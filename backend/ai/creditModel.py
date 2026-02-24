"""
AgriFinance Credit Scoring Model
Predicts farmer creditworthiness based on multiple factors
"""

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import numpy as np
import joblib
from typing import Optional, List
import os

app = FastAPI(title="AgriFinance Credit Scoring API")

# Model placeholder - will be loaded once trained
credit_model = None
scaler = None

class FarmerData(BaseModel):
    """Input data for credit scoring"""
    farmer_id: str
    farm_size: float  # in hectares
    crop_type: str
    historical_yield: List[float]  # kg/hectare for past seasons
    rainfall_12m: float  # mm in last 12 months
    temperature_avg: float  # average temperature in °C
    soil_ph: float
    soil_organic_carbon: float
    previous_loans: int
    repayment_history: List[int]  # 1 for on-time, 0 for late
    years_farming: int
    education_level: int  # 0-5 scale
    cooperative_member: bool
    distance_to_market: float  # km

class CreditScore(BaseModel):
    """Credit score output"""
    farmer_id: str
    credit_score: int  # 0-100
    risk_category: str  # Low, Medium, High
    recommended_loan_amount: float
    max_loan_amount: float
    factors: dict
    confidence: float

def calculate_yield_stability(yields: List[float]) -> float:
    """Calculate coefficient of variation for yield stability"""
    if len(yields) < 2:
        return 0.5
    
    mean_yield = np.mean(yields)
    std_yield = np.std(yields)
    
    if mean_yield == 0:
        return 0
    
    cv = std_yield / mean_yield
    # Lower CV = more stable = better score
    stability = max(0, 1 - (cv / 2))
    return stability

def calculate_repayment_score(repayment_history: List[int]) -> float:
    """Calculate repayment reliability score"""
    if len(repayment_history) == 0:
        return 0.5  # Neutral for new farmers
    
    on_time_rate = sum(repayment_history) / len(repayment_history)
    return on_time_rate

def categorize_risk(score: int) -> str:
    """Categorize risk based on credit score"""
    if score >= 70:
        return "Low Risk"
    elif score >= 50:
        return "Medium Risk"
    else:
        return "High Risk"

def calculate_loan_limits(score: int, farm_size: float, avg_yield: float) -> tuple:
    """Calculate recommended and maximum loan amounts"""
    # Base calculation on farm productivity potential
    estimated_revenue = farm_size * avg_yield * 50  # Assuming KES 50/kg
    
    # Adjust by credit score
    score_multiplier = score / 100
    
    recommended = estimated_revenue * 0.3 * score_multiplier
    maximum = estimated_revenue * 0.5 * score_multiplier
    
    return round(recommended, 2), round(maximum, 2)

@app.post("/predict", response_model=CreditScore)
async def predict_credit_score(data: FarmerData):
    """
    Predict credit score for a farmer
    """
    try:
        # Feature Engineering
        avg_yield = np.mean(data.historical_yield) if data.historical_yield else 0
        yield_stability = calculate_yield_stability(data.historical_yield)
        repayment_score = calculate_repayment_score(data.repayment_history)
        
        # Score components (weights sum to 100)
        scores = {
            "yield_performance": min(30, (avg_yield / 5000) * 30),  # 30% weight
            "yield_stability": yield_stability * 15,  # 15% weight
            "repayment_history": repayment_score * 25,  # 25% weight
            "farm_size": min(10, (data.farm_size / 10) * 10),  # 10% weight
            "experience": min(10, (data.years_farming / 20) * 10),  # 10% weight
            "soil_quality": (data.soil_ph / 7.0) * 5,  # 5% weight
            "cooperative_membership": 5 if data.cooperative_member else 0,  # 5% weight
        }
        
        # Calculate total score
        total_score = int(sum(scores.values()))
        total_score = min(100, max(0, total_score))
        
        # Determine risk category
        risk = categorize_risk(total_score)
        
        # Calculate loan limits
        recommended, maximum = calculate_loan_limits(
            total_score, 
            data.farm_size, 
            avg_yield
        )
        
        # Confidence based on data completeness
        data_completeness = (
            len(data.historical_yield) / 3 * 0.4 +
            len(data.repayment_history) / 3 * 0.4 +
            0.2  # Base confidence
        )
        confidence = min(1.0, data_completeness)
        
        return CreditScore(
            farmer_id=data.farmer_id,
            credit_score=total_score,
            risk_category=risk,
            recommended_loan_amount=recommended,
            max_loan_amount=maximum,
            factors=scores,
            confidence=round(confidence, 2)
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "model_loaded": credit_model is not None,
        "version": "1.0.0"
    }

@app.post("/train")
async def train_model():
    """
    Endpoint to trigger model training (placeholder)
    In production, this would load training data and retrain the model
    """
    return {
        "message": "Model training initiated",
        "status": "pending"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
