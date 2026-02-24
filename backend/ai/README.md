# AgriFin AI Assister Services

This directory contains the Python-based AgriFin AI Assister services for credit scoring and yield prediction.

## Setup

### 1. Install Python (if not already installed)

Download and install Python 3.9+ from [python.org](https://www.python.org/downloads/)

Make sure to check "Add Python to PATH" during installation.

### 2. Create Virtual Environment (Recommended)

```bash
# Windows
python -m venv venv
.\venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

## Running the Services

### Credit Scoring Service (Port 8000)

```bash
python creditModel.py
```

Or with uvicorn directly:
```bash
uvicorn creditModel:app --reload --port 8000
```

### Yield Prediction Service (Port 8001)

```bash
python yieldModel.py
```

Or with uvicorn directly:
```bash
uvicorn yieldModel:app --reload --port 8001
```

## Testing the APIs

### Credit Scoring API

**Endpoint**: `http://localhost:8000/predict`

**Example Request**:
```bash
curl -X POST "http://localhost:8000/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "farmer_id": "F001",
    "farm_size": 5.0,
    "crop_type": "maize",
    "historical_yield": [3500, 3800, 3200],
    "rainfall_12m": 650.0,
    "temperature_avg": 24.5,
    "soil_ph": 6.5,
    "soil_organic_carbon": 12.0,
    "previous_loans": 2,
    "repayment_history": [1, 1, 1],
    "years_farming": 10,
    "education_level": 3,
    "cooperative_member": true,
    "distance_to_market": 8.5
  }'
```

**Health Check**: `http://localhost:8000/health`

### Yield Prediction API

**Endpoint**: `http://localhost:8001/predict`

**Example Request**:
```bash
curl -X POST "http://localhost:8001/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "farmer_id": "F001",
    "crop_type": "maize",
    "farm_size": 5.0,
    "soil_ph": 6.5,
    "soil_organic_carbon": 12.0,
    "soil_texture": "loam",
    "total_rainfall": 650.0,
    "avg_temperature": 24.5,
    "max_temperature": 32.0,
    "min_temperature": 18.0,
    "fertilizer_used": true,
    "irrigation_available": false,
    "pest_control": true,
    "planting_date": "2025-03-15",
    "previous_yield": 3500.0
  }'
```

**Health Check**: `http://localhost:8001/health`
**List Crops**: `http://localhost:8001/crops`

## API Documentation

Once the services are running, visit:
- Credit Scoring: `http://localhost:8000/docs`
- Yield Prediction: `http://localhost:8001/docs`

FastAPI provides interactive API documentation automatically.

## Integration with Node.js Backend

The Node.js backend calls these Python services via HTTP requests. Configure the URLs in your backend `.env` file:

```env
AI_SERVICE_URL=http://localhost:8000
YIELD_SERVICE_URL=http://localhost:8001
```

## Production Deployment

For production, consider:
1. **AWS Lambda** - Serverless deployment
2. **Docker** - Containerized deployment
3. **Kubernetes** - Scalable container orchestration
4. **Google Cloud Run** - Serverless containers

### Docker Example

Create `Dockerfile`:
```dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000
CMD ["uvicorn", "creditModel:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run:
```bash
docker build -t agrifinance-credit-api .
docker run -p 8000:8000 agrifinance-credit-api
```

## Model Training

To train models with real data:

1. Collect historical data (yields, weather, soil, repayment records)
2. Create training dataset in CSV or database
3. Use scikit-learn or TensorFlow to train models
4. Save trained models with joblib or pickle
5. Load models in the FastAPI services

Example:
```python
import joblib
from sklearn.ensemble import RandomForestClassifier

# Train model
model = RandomForestClassifier()
model.fit(X_train, y_train)

# Save model
joblib.dump(model, 'credit_model.pkl')

# Load in API
credit_model = joblib.load('credit_model.pkl')
```

## Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:8000 | xargs kill -9
```

### Module Not Found
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### Permission Errors
Run terminal as Administrator (Windows) or use `sudo` (macOS/Linux)

## Notes

- Current implementation uses rule-based algorithms
- For production, train ML models with real farmer data
- AgriFin AI Assister uses SHAP for model interpretability in the credit model
- Implement model versioning and A/B testing
- Monitor model performance and retrain regularly
