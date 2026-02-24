# 🚀 AgriFinance Backend - Quick Start Guide

## Prerequisites Checklist
- ✅ Node.js 18+ installed
- ✅ MongoDB installed OR MongoDB Atlas account
- ⬜ Postman (optional, for API testing)

---

## Option 1: Quick Start (Without MongoDB)

The backend will start even without MongoDB for testing the API structure:

```bash
cd D:\AgriFinance\backend
npm install
npm start
```

Visit: http://localhost:5000

---

## Option 2: Full Setup (With MongoDB)

### Step 1: Install MongoDB

**Option A - Local MongoDB:**
Download from https://www.mongodb.com/try/download/community

**Option B - MongoDB Atlas (Cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string

### Step 2: Configure Environment

```bash
cd D:\AgriFinance\backend
copy .env.example .env
```

Edit `.env` and set:
```env
MONGODB_URI=mongodb://localhost:27017/agrifinance
# OR for Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/agrifinance
```

### Step 3: Install & Run

```bash
npm install
npm start
```

---

## Testing the API

### Health Check
```bash
curl http://localhost:5000/health
```

### Register a Farmer
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"John Kamau\",\"email\":\"john@example.com\",\"phone\":\"+254700000000\",\"county\":\"Nakuru\",\"farmSize\":5}"
```

### Get All Endpoints
```bash
curl http://localhost:5000/
```

---

## API Endpoints Overview

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/health` | Health check |
| POST | `/api/auth/register` | Register farmer |
| POST | `/api/auth/login` | Login |
| GET | `/api/farmers/:id` | Get farmer |
| GET | `/api/sacco/farmers` | List farmers (SACCO view) |
| GET | `/api/sacco/dashboard` | SACCO stats |
| POST | `/api/sacco/loans/:id/decision` | Approve/reject loan |

---

## Database Models Created

✅ **Farmer** - User profiles, credit scores, verification status
✅ **FarmData** - Planting records, yields, inputs, NDVI data
✅ **Loan** - Loan applications, repayment schedules, AI recommendations
✅ **WeatherData** - Weather snapshots and forecasts

---

## Next Steps

1. ✅ Backend is running
2. Connect frontend to backend (update API URL in frontend/.env)
3. Add sample data via Postman or scripts
4. Integrate external APIs (weather, satellite)
5. Add AI models for yield prediction

---

## Troubleshooting

**Port 5000 already in use?**
```bash
# Change port in .env
PORT=5001
```

**MongoDB connection error?**
- Check MongoDB is running: `mongod --version`
- Or use MongoDB Atlas cloud database
- Backend will start without MongoDB but won't save data

**Module not found errors?**
```bash
cd D:\AgriFinance\backend
npm install
```

---

## Development Commands

```bash
# Start server (auto-restart on changes)
npm run dev

# Start server (production)
npm start

# Run tests
npm test
```

---

**🎉 Backend is ready! Connect it to your frontend.**
