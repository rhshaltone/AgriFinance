# AgriFinance Platform - Complete Setup Guide

This guide will walk you through setting up the complete AgriFinance platform from scratch.

## Prerequisites

### Required Software
- **Node.js** 18+ (https://nodejs.org/)
- **Python** 3.9+ (https://www.python.org/)
- **MongoDB** (https://www.mongodb.com/try/download/community)
- **Git** (https://git-scm.com/)

### Optional Software
- **PostgreSQL** (for analytics)
- **Redis** (for caching)
- **Docker** (for containerization)

## Quick Start

### 1. Clone/Download the Project
```bash
cd D:\AgriFinance
```

### 2. Backend Setup

#### Install Node.js Dependencies
```bash
cd backend
npm install
```

#### Create Environment File
```bash
# Windows PowerShell
Copy-Item .env.example .env

# macOS/Linux
cp .env.example .env
```

#### Configure Environment Variables
Edit `backend/.env` and add your API keys:
```env
# Database
MONGODB_URI=mongodb://localhost:27017/agrifinance

# Firebase (Get from Firebase Console)
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_PROJECT_ID=your-project-id

# OpenWeatherMap (https://openweathermap.org/api)
OPENWEATHER_API_KEY=your_openweather_api_key

# MPesa (https://developer.safaricom.co.ke/)
MPESA_CONSUMER_KEY=your_mpesa_consumer_key
MPESA_CONSUMER_SECRET=your_mpesa_consumer_secret

# Africa's Talking (https://africastalking.com/)
AFRICASTALKING_API_KEY=your_africastalking_api_key
AFRICASTALKING_USERNAME=your_africastalking_username

# JWT Secret (Generate a random string)
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters
```

### 3. Frontend Setup

#### Install Dependencies
```bash
cd ../frontend
npm install
```

#### Create Environment File
```bash
# Windows PowerShell
Copy-Item .env.example .env

# macOS/Linux
cp .env.example .env
```

#### Configure Environment Variables
Edit `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api/v1

# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
```

### 4. AI Services Setup (Python)

#### Navigate to AI Directory
```bash
cd ../backend/ai
```

#### Create Virtual Environment
```bash
# Windows
python -m venv venv
.\venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

#### Install Python Dependencies
```bash
pip install -r requirements.txt
```

## Running the Application

### Option 1: Run Everything Manually

#### Terminal 1: MongoDB
```bash
mongod
```

#### Terminal 2: Backend API
```bash
cd backend
npm run dev
```
Backend will run on: http://localhost:5000

#### Terminal 3: Frontend
```bash
cd frontend
npm run dev
```
Frontend will run on: http://localhost:5173

#### Terminal 4: Credit Scoring AI Service
```bash
cd backend/ai
# Activate venv first if not already active
python creditModel.py
```
Credit API will run on: http://localhost:8000

#### Terminal 5: Yield Prediction AI Service
```bash
cd backend/ai
# Activate venv first if not already active
python yieldModel.py
```
Yield API will run on: http://localhost:8001

### Option 2: Use Process Manager (Recommended)

Create a startup script:

**Windows (start-all.ps1):**
```powershell
# Start MongoDB
Start-Process mongod

# Start Backend
Start-Process -FilePath "npm" -ArgumentList "run", "dev" -WorkingDirectory ".\backend"

# Start Frontend
Start-Process -FilePath "npm" -ArgumentList "run", "dev" -WorkingDirectory ".\frontend"

# Start AI Services
Start-Process -FilePath "python" -ArgumentList "creditModel.py" -WorkingDirectory ".\backend\ai"
Start-Process -FilePath "python" -ArgumentList "yieldModel.py" -WorkingDirectory ".\backend\ai"
```

**macOS/Linux (start-all.sh):**
```bash
#!/bin/bash

# Start MongoDB
mongod &

# Start Backend
cd backend && npm run dev &

# Start Frontend
cd ../frontend && npm run dev &

# Start AI Services
cd ../backend/ai
source venv/bin/activate
python creditModel.py &
python yieldModel.py &
```

## Testing the Setup

### 1. Check Backend Health
```bash
curl http://localhost:5000/health
```

### 2. Check AI Services
```bash
# Credit Scoring
curl http://localhost:8000/health

# Yield Prediction
curl http://localhost:8001/health
```

### 3. Open Frontend
Visit: http://localhost:5173

## API Keys Setup Guide

### Firebase Setup
1. Go to https://console.firebase.google.com/
2. Create a new project or select existing
3. Go to Project Settings > General
4. Copy your Firebase configuration
5. Go to Project Settings > Service Accounts
6. Generate new private key
7. Save as `backend/config/firebase-service-account.json`

### OpenWeatherMap Setup
1. Go to https://openweathermap.org/api
2. Sign up for free account
3. Go to API Keys section
4. Copy your API key

### MPesa Daraja Setup (For Kenya)
1. Go to https://developer.safaricom.co.ke/
2. Create an account
3. Create a new app
4. Get your Consumer Key and Consumer Secret
5. Use sandbox credentials for testing

### Africa's Talking Setup
1. Go to https://africastalking.com/
2. Sign up for account
3. Go to Settings > API Key
4. Copy your API key and username

### SoilGrids API
- Free to use, no API key required
- API: https://rest.isric.org/soilgrids/v2.0

### NASA POWER API
- Free to use, no API key required
- API: https://power.larc.nasa.gov/api

## Database Setup

### MongoDB

#### Local Installation
```bash
# Windows (with MongoDB installed)
mongod --dbpath C:\data\db

# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

#### Cloud MongoDB (Recommended for Production)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### Creating Initial Data

You can seed the database with sample data:

```bash
cd backend
node scripts/seed.js
```

## Common Issues & Solutions

### Port Already in Use

#### Windows
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with actual number)
taskkill /PID <PID> /F
```

#### macOS/Linux
```bash
# Find and kill process using port 5000
lsof -ti:5000 | xargs kill -9
```

### Python Module Not Found
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### MongoDB Connection Failed
- Check if MongoDB is running: `mongod --version`
- Check connection string in `.env`
- Ensure MongoDB service is started

### Firebase Authentication Errors
- Verify Firebase config in both frontend and backend
- Check service account JSON file path
- Ensure Firebase project has Authentication enabled

### CORS Errors
- Update `CORS_ORIGIN` in backend `.env`
- Add your frontend URL to allowed origins

## Development Workflow

### Making Changes

#### Frontend Changes
- Edit files in `frontend/src/`
- Hot reload is enabled (changes appear automatically)

#### Backend Changes
- Edit files in `backend/`
- Nodemon will restart server automatically

#### AI Model Changes
- Edit files in `backend/ai/`
- Restart Python services manually

### Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## Deployment

### Production Checklist

- [ ] Set `NODE_ENV=production` in backend
- [ ] Update all API URLs to production domains
- [ ] Use production API keys (not sandbox)
- [ ] Enable MongoDB authentication
- [ ] Set up SSL/TLS certificates
- [ ] Configure firewall rules
- [ ] Set up monitoring (Sentry, DataDog)
- [ ] Enable backup systems
- [ ] Review security settings

### Deployment Options

1. **Vercel** (Frontend)
2. **Heroku/Railway** (Backend)
3. **AWS Lambda** (AI Services)
4. **MongoDB Atlas** (Database)
5. **Full Stack on AWS/GCP/Azure**

See `ARCHITECTURE.md` for detailed deployment architecture.

## Project Structure

```
AgriFinance/
├── frontend/                 # React frontend
│   ├── src/
│   ├── .env
│   └── package.json
├── backend/                  # Node.js backend
│   ├── routes/
│   ├── models/
│   ├── utils/               # API integrations
│   ├── integrations/        # MPesa, USSD
│   ├── ai/                  # Python AI services
│   ├── .env
│   └── package.json
├── API_INTEGRATION.md       # API documentation
├── ARCHITECTURE.md          # System architecture
└── README.md               # Project overview
```

## Getting Help

### Documentation
- **API Integration**: See `API_INTEGRATION.md`
- **Architecture**: See `ARCHITECTURE.md`
- **AI Services**: See `backend/ai/README.md`

### Support
- Email: dev@agrifinance.co.ke
- Issues: Create GitHub issue
- Slack: #agrifinance-dev

## Next Steps

1. ✅ Complete this setup guide
2. 📚 Read `API_INTEGRATION.md` for API details
3. 🏗️ Review `ARCHITECTURE.md` for system design
4. 🧪 Test all API endpoints
5. 💡 Start building features!

## Security Notes

- Never commit `.env` files to Git
- Keep API keys secure
- Use environment variables for secrets
- Enable rate limiting in production
- Regularly update dependencies
- Implement proper authentication

---

**Last Updated**: October 29, 2025
**Version**: 1.0.0
