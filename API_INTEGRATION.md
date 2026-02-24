# API Integration Guide for AgriFinance Platform

This document provides a comprehensive overview of all APIs integrated into the AgriFinance platform, their purposes, and implementation details.

---

## 🌍 1️⃣ Weather & Climate APIs

### 🔹 OpenWeatherMap API

**Purpose:** Fetch real-time and historical weather data (rainfall, temperature, humidity).

**Why it matters:** AI uses this data to estimate yield risks, droughts, and soil-water balance.

**Use in app:**
- **Farmers' dashboards (frontend):** Show local rainfall forecast.
- **Backend AI model:** Feed climate variables into yield prediction model.

**Website:** https://openweathermap.org/api

**Access:** Create a free account → Get API key → Use `/data/2.5/weather` or `/data/2.5/forecast` endpoints.

**Backend File:** `/backend/utils/weather.js`

**Example Usage:**
```javascript
GET https://api.openweathermap.org/data/2.5/weather?lat=-1.2&lon=36.8&appid={API_KEY}
```

---

### 🔹 NASA POWER API

**Purpose:** Provides satellite-based agricultural weather data (solar radiation, rainfall, evapotranspiration).

**Use:** Train ML models for yield prediction and soil–climate correlation.

**Website:** https://power.larc.nasa.gov/

**Backend File:** `/backend/utils/nasaPower.js`

**Example Usage:**
```javascript
GET https://power.larc.nasa.gov/api/temporal/daily/point?parameters=PRECTOTCORR,T2M&community=AG&longitude=36.8&latitude=-1.2&start=20240101&end=20241231&format=JSON
```

---

### 🔹 FAO AgroAPI

**Purpose:** Global agricultural datasets (soil profiles, crop distribution, productivity).

**Use:** Helps determine what crops perform best in each region.

**Website:** https://data.apps.fao.org/

**Backend File:** `/backend/utils/agrodata.js`

---

## 🌾 2️⃣ Soil, Crop & Land APIs

### 🔹 SoilGrids API (by ISRIC)

**Purpose:** Provides soil composition (pH, clay, sand, organic carbon) for any coordinates.

**Why it matters:** Helps AI recommend best crops for each farm and predict yield quality.

**Website:** https://soilgrids.org/api/

**Backend File:** `/backend/utils/soil.js`

**Example Usage:**
```bash
GET https://rest.isric.org/soilgrids/v2.0/properties/query?lon=36.8&lat=-1.2
```

---

### 🔹 Google Earth Engine API

**Purpose:** Satellite imagery for monitoring crop cover, land use, and vegetation health.

**Use:** Detects actual farm activity (to prevent misinformation or loan fraud).

**Website:** https://developers.google.com/earth-engine

**Backend File:** `/backend/utils/earthEngine.js`

**Note:** Requires service account authentication and project setup.

---

## 💰 3️⃣ Financial & Credit Scoring APIs

### 🔹 MPesa Daraja API

**Purpose:** Handle mobile payments, credit disbursement, and repayments.

**Use:** Farmers receive loans and pay installments securely via MPesa.

**Website:** https://developer.safaricom.co.ke/

**Backend File:** `/backend/integrations/mpesa.js`

**Key Features:**
- STK Push (Lipa Na M-Pesa Online)
- B2C (Business to Customer) for loan disbursement
- C2B (Customer to Business) for repayments
- Transaction status queries

---

### 🔹 CreditScore Engine (Custom AI API)

**Purpose:** Internal API for your trained ML model that predicts farmer creditworthiness.

**Use:** Receives farmer yield data → Returns credit score (0–100).

**Backend File:** `/backend/ai/creditModel.py`

**Endpoint:** `/api/v1/credit-score`

**Frameworks:** Python (FastAPI / Flask), integrated with Node.js backend.

**Input Features:**
- Farm size (acres)
- Historical yield data
- Crop type
- Weather patterns
- Soil quality
- Market prices
- Repayment history

---

## 🧠 4️⃣ AI & Machine Learning APIs

### 🔹 OpenAI API / Claude API (Anthropic)

**Purpose:** Natural language summaries, farmer support chatbots, or explainable AI insights.

**Use:**
- **Claude:** Generate summaries, recommendations, or advice.
- **OpenAI:** Translate between English, Swahili, Luo, or Kikuyu for inclusivity.

**Websites:**
- https://platform.openai.com/
- https://www.anthropic.com/

**Backend File:** `/backend/ai/advisor.js`

**Features:**
- Multi-language support
- Agricultural advice generation
- Loan application assistance
- Market insights

---

### 🔹 TensorFlow / PyTorch API

**Purpose:** Local AI training environment for yield and financial risk prediction.

**Use:** Model training, testing, and serving (in Colab or backend).

**Backend Files:**
- `/backend/ai/train_yield_model.ipynb`
- `/backend/ai/train_credit_model.ipynb`
- `/backend/ai/serve_model.py`

---

## 📍 5️⃣ Location & Mapping APIs

### 🔹 Google Maps API

**Purpose:** Show farm locations and connect farmers with nearby buyers or cooperatives.

**Website:** https://developers.google.com/maps

**Frontend File:** `/frontend/components/MapView.tsx`

**Features:**
- Geocoding (address to coordinates)
- Reverse geocoding
- Distance calculations
- Visual farm mapping

---

### 🔹 Mapbox API (Alternative to Google Maps)

**Purpose:** Cheaper visualization and offline map support for rural areas.

**Website:** https://www.mapbox.com/

**Frontend File:** `/frontend/components/FarmLocator.tsx`

**Advantages:**
- Lower cost
- Offline map support
- Custom styling
- Better performance for rural areas

---

## 💬 6️⃣ Communication APIs

### 🔹 Twilio API

**Purpose:** SMS notifications for credit updates, weather alerts, or yield advice.

**Website:** https://www.twilio.com/

**Backend File:** `/backend/utils/sms.js`

**Use Cases:**
- Loan approval notifications
- Repayment reminders
- Weather alerts
- Market price updates

---

### 🔹 Africa's Talking API

**Purpose:** USSD and SMS support for offline farmers.

**Website:** https://africastalking.com/

**Backend File:** `/backend/integrations/ussd.js`

**Features:**
- USSD menu system for feature phones
- Bulk SMS
- Lower cost for African markets
- Local carrier integration

---

## 🧾 7️⃣ Data Storage & Authentication APIs

### 🔹 Firebase / Supabase

**Purpose:** Auth (email/phone login), file uploads (farm pictures), and database.

**Website:** https://firebase.google.com/ or https://supabase.io/

**Files:**
- `/frontend/firebase/config.js`
- `/backend/config/firebase.js`

**Features:**
- Authentication (Email, Phone, Social)
- Cloud Storage (farm photos, documents)
- Real-time Database
- Cloud Firestore

---

### 🔹 MongoDB Atlas / PostgreSQL

**Purpose:** Store farmer profiles, loan data, and produce history.

**Website:** https://www.mongodb.com/atlas

**Backend File:** `/backend/models/Farmer.js`

**Collections/Tables:**
- Farmers
- Loans
- Transactions
- Yields
- Markets
- Cooperatives

---

## 🔐 8️⃣ Admin Dashboard APIs

**Purpose:** View registered farmers, verify data, monitor loan repayments, and approve new cooperatives.

**Internal Endpoints:**
- `/api/v1/admin/farmers` - List and manage farmers
- `/api/v1/admin/loans` - Monitor loan portfolio
- `/api/v1/admin/markets` - Manage market connections
- `/api/v1/admin/analytics` - Dashboard metrics

**Frontend File:** `/frontend/pages/AdminDashboard.jsx`

---

## 📚 Technology Stack

| Layer         | Language / Framework     | Purpose                            |
| ------------- | ------------------------ | ---------------------------------- |
| Frontend      | React + Tailwind CSS     | User interfaces                    |
| Backend       | Node.js (Express)        | API routing, auth, integration     |
| AI Model      | Python (FastAPI / Flask) | Credit scoring, yield prediction   |
| Database      | MongoDB / PostgreSQL     | Data persistence                   |
| Mobile / USSD | Africa's Talking         | Offline access                     |
| AI Assistant  | Claude / OpenAI          | Advisory chatbot & text generation |

---

## ⚙ Training the AI Model

### Steps:

1. **Collect data:** yields, weather, soil, farm size, crop type
2. **Clean and normalize:** using pandas in `/backend/ai/data_preparation.ipynb`
3. **Train models:** yield & credit models using XGBoost or TensorFlow
4. **Evaluate:** with F1-score, ROC-AUC, and SHAP for interpretability
5. **Export model:** and deploy via FastAPI as `/api/v1/predict`

### Model Features:

**Input Variables:**
- Farm size (hectares)
- Soil type and pH
- Historical rainfall (12 months)
- Temperature patterns
- Crop type
- Planting and harvest dates
- Previous yields
- Market prices

**Output Variables:**
- Predicted yield (kg/hectare)
- Credit score (0-100)
- Risk assessment (low/medium/high)
- Recommended loan amount

---

## 🧭 Overall Data Flow

1. **Farmer registers** (Firebase Auth)
2. **System collects data** (land, crops, yields)
3. **Backend fetches** weather + soil data (OpenWeather + SoilGrids)
4. **AI model predicts** credit score (Python API)
5. **Loan system** integrates via MPesa Daraja API
6. **Admin reviews** from dashboard
7. **Farmer gets updates** via SMS/USSD (Twilio / Africa's Talking)

---

## 🔑 Environment Variables Required

### Backend (.env)

```env
# Database
MONGODB_URI=
POSTGRES_URI=

# Firebase
FIREBASE_API_KEY=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=

# Weather APIs
OPENWEATHER_API_KEY=
NASA_POWER_API_KEY=

# Soil & Earth
SOILGRIDS_API_KEY=
GOOGLE_EARTH_ENGINE_KEY=

# Financial
MPESA_CONSUMER_KEY=
MPESA_CONSUMER_SECRET=
MPESA_PASSKEY=
MPESA_SHORTCODE=

# AI Services
OPENAI_API_KEY=
ANTHROPIC_API_KEY=

# Communication
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
AFRICASTALKING_API_KEY=
AFRICASTALKING_USERNAME=

# Maps
GOOGLE_MAPS_API_KEY=
MAPBOX_ACCESS_TOKEN=

# Security
JWT_SECRET=
ENCRYPTION_KEY=
```

### Frontend (.env)

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_GOOGLE_MAPS_API_KEY=
VITE_MAPBOX_ACCESS_TOKEN=
```

---

## 📦 Required Dependencies

### Backend (Node.js)

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "axios": "^1.6.0",
    "firebase-admin": "^12.0.0",
    "mongoose": "^8.0.0",
    "pg": "^8.11.0",
    "dotenv": "^16.3.1",
    "cors": "^2.8.5",
    "jsonwebtoken": "^9.0.2",
    "bcryptjs": "^2.4.3",
    "twilio": "^4.19.0",
    "africastalking": "^0.6.2"
  }
}
```

### AI Service (Python)

```txt
fastapi==0.104.1
uvicorn==0.24.0
tensorflow==2.15.0
scikit-learn==1.3.2
pandas==2.1.3
numpy==1.26.2
xgboost==2.0.2
shap==0.44.0
```

---

## 🚀 Next Steps

1. Set up all API accounts and obtain keys
2. Configure environment variables
3. Install dependencies for backend and AI services
4. Create database schemas
5. Implement utility functions for each API
6. Train and deploy AI models
7. Build frontend components
8. Test end-to-end workflows
9. Deploy to production

---

## 📞 Support Resources

- **OpenWeatherMap:** https://openweathermap.org/api
- **MPesa Sandbox:** https://developer.safaricom.co.ke/test_credentials
- **Firebase Console:** https://console.firebase.google.com/
- **Africa's Talking Sandbox:** https://account.africastalking.com/apps/sandbox

---

*Last Updated: October 29, 2025*
