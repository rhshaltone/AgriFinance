"""
AgriFinance Yield Prediction Model
Predicts crop yields based on weather, soil, and farming practices
"""

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List
import numpy as np

app = FastAPI(title="AgriFinance Yield Prediction API")

class YieldPredictionInput(BaseModel):
    """Input data for yield prediction"""
    farmer_id: str
    crop_type: str
    farm_size: float  # hectares
    
    # Soil data
    soil_ph: float
    soil_organic_carbon: float
    soil_nitrogen: Optional[float] = None
    soil_phosphorus: Optional[float] = None
    soil_texture: str  # clay, loam, sandy, etc.
    
    # Weather data (growing season)
    total_rainfall: float  # mm
    avg_temperature: float  # °C
    max_temperature: float
    min_temperature: float
    solar_radiation: Optional[float] = None
    
    # Farming practices
    fertilizer_used: bool
    irrigation_available: bool
    pest_control: bool
    planting_date: str  # YYYY-MM-DD
    
    # Historical
    previous_yield: Optional[float] = None

class YieldPrediction(BaseModel):
    """Yield prediction output"""
    farmer_id: str
    crop_type: str
    predicted_yield: float  # kg/hectare
    confidence_interval: tuple  # (lower, upper) bounds
    yield_category: str  # Poor, Average, Good, Excellent
    factors: dict
    recommendations: List[str]

def get_crop_optimal_conditions(crop_type: str) -> dict:
    """Get optimal growing conditions for each crop"""
    conditions = {
        "maize": {
            "optimal_temp": (20, 30),
            "optimal_rainfall": (500, 800),
            "optimal_ph": (5.5, 7.5)
        },
        "wheat": {
            "optimal_temp": (15, 25),
            "optimal_rainfall": (400, 650),
            "optimal_ph": (6.0, 7.5)
        },
        "beans": {
            "optimal_temp": (18, 28),
            "optimal_rainfall": (400, 600),
            "optimal_ph": (6.0, 7.0)
        },
        "rice": {
            "optimal_temp": (20, 35),
            "optimal_rainfall": (1000, 2000),
            "optimal_ph": (5.0, 6.5)
        },
        "potatoes": {
            "optimal_temp": (15, 20),
            "optimal_rainfall": (500, 700),
            "optimal_ph": (5.5, 6.5)
        }
    }
    
    return conditions.get(crop_type.lower(), conditions["maize"])

def calculate_weather_score(crop_type: str, temp: float, rainfall: float) -> float:
    """Calculate how well weather conditions match crop requirements"""
    optimal = get_crop_optimal_conditions(crop_type)
    
    # Temperature score
    temp_min, temp_max = optimal["optimal_temp"]
    if temp_min <= temp <= temp_max:
        temp_score = 1.0
    else:
        temp_diff = min(abs(temp - temp_min), abs(temp - temp_max))
        temp_score = max(0, 1 - (temp_diff / 10))
    
    # Rainfall score
    rain_min, rain_max = optimal["optimal_rainfall"]
    if rain_min <= rainfall <= rain_max:
        rain_score = 1.0
    else:
        rain_diff = min(abs(rainfall - rain_min), abs(rainfall - rain_max))
        rain_score = max(0, 1 - (rain_diff / 200))
    
    return (temp_score + rain_score) / 2

def calculate_soil_score(crop_type: str, ph: float, organic_carbon: float) -> float:
    """Calculate soil suitability score"""
    optimal = get_crop_optimal_conditions(crop_type)
    
    # pH score
    ph_min, ph_max = optimal["optimal_ph"]
    if ph_min <= ph <= ph_max:
        ph_score = 1.0
    else:
        ph_diff = min(abs(ph - ph_min), abs(ph - ph_max))
        ph_score = max(0, 1 - (ph_diff / 2))
    
    # Organic carbon score (higher is better, up to a point)
    oc_score = min(1.0, organic_carbon / 20)
    
    return (ph_score + oc_score) / 2

def categorize_yield(predicted: float, crop_type: str) -> str:
    """Categorize yield as Poor, Average, Good, or Excellent"""
    # Baseline yields (kg/hectare) for different crops
    baseline = {
        "maize": 3000,
        "wheat": 2500,
        "beans": 1500,
        "rice": 4000,
        "potatoes": 8000
    }
    
    base = baseline.get(crop_type.lower(), 3000)
    ratio = predicted / base
    
    if ratio >= 1.2:
        return "Excellent"
    elif ratio >= 0.9:
        return "Good"
    elif ratio >= 0.6:
        return "Average"
    else:
        return "Poor"

def generate_recommendations(data: YieldPredictionInput, scores: dict) -> List[str]:
    """Generate actionable recommendations"""
    recommendations = []
    
    if scores["weather"] < 0.7:
        if data.total_rainfall < 400:
            recommendations.append("Consider irrigation to supplement low rainfall")
        if data.avg_temperature > 30:
            recommendations.append("High temperatures detected - mulching can help retain soil moisture")
    
    if scores["soil"] < 0.7:
        optimal = get_crop_optimal_conditions(data.crop_type)
        if data.soil_ph < optimal["optimal_ph"][0]:
            recommendations.append("Soil is too acidic - consider lime application")
        elif data.soil_ph > optimal["optimal_ph"][1]:
            recommendations.append("Soil is too alkaline - consider sulfur application")
        
        if data.soil_organic_carbon < 10:
            recommendations.append("Low organic matter - add compost or manure")
    
    if not data.fertilizer_used:
        recommendations.append("Fertilizer application can significantly boost yields")
    
    if not data.pest_control:
        recommendations.append("Implement integrated pest management strategies")
    
    if not recommendations:
        recommendations.append("Conditions are optimal - maintain current practices")
    
    return recommendations

@app.post("/predict", response_model=YieldPrediction)
async def predict_yield(data: YieldPredictionInput):
    """
    Predict crop yield based on multiple factors
    """
    try:
        # Calculate component scores
        weather_score = calculate_weather_score(
            data.crop_type, 
            data.avg_temperature, 
            data.total_rainfall
        )
        
        soil_score = calculate_soil_score(
            data.crop_type,
            data.soil_ph,
            data.soil_organic_carbon
        )
        
        # Management practices score
        management_score = (
            (0.3 if data.fertilizer_used else 0) +
            (0.3 if data.irrigation_available else 0) +
            (0.2 if data.pest_control else 0) +
            0.2  # Base score
        )
        
        # Baseline yield for crop
        baseline_yields = {
            "maize": 3000,
            "wheat": 2500,
            "beans": 1500,
            "rice": 4000,
            "potatoes": 8000
        }
        baseline = baseline_yields.get(data.crop_type.lower(), 3000)
        
        # Calculate predicted yield
        combined_score = (
            weather_score * 0.4 +
            soil_score * 0.35 +
            management_score * 0.25
        )
        
        predicted = baseline * combined_score
        
        # Adjust based on historical yield if available
        if data.previous_yield:
            predicted = (predicted * 0.7) + (data.previous_yield * 0.3)
        
        # Confidence interval (±15%)
        lower_bound = predicted * 0.85
        upper_bound = predicted * 1.15
        
        # Categorize yield
        category = categorize_yield(predicted, data.crop_type)
        
        # Scores breakdown
        factors = {
            "weather_conditions": round(weather_score, 2),
            "soil_quality": round(soil_score, 2),
            "management_practices": round(management_score, 2),
            "overall_score": round(combined_score, 2)
        }
        
        # Generate recommendations
        recommendations = generate_recommendations(data, {
            "weather": weather_score,
            "soil": soil_score,
            "management": management_score
        })
        
        return YieldPrediction(
            farmer_id=data.farmer_id,
            crop_type=data.crop_type,
            predicted_yield=round(predicted, 2),
            confidence_interval=(round(lower_bound, 2), round(upper_bound, 2)),
            yield_category=category,
            factors=factors,
            recommendations=recommendations
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "version": "1.0.0"
    }

@app.get("/crops")
async def list_supported_crops():
    """List all supported crops"""
    return {
        "crops": ["maize", "wheat", "beans", "rice", "potatoes"],
        "count": 5
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
