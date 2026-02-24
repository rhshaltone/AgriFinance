# AgriFinance Backend API

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Edit `.env` with your actual values.

### 3. Start MongoDB
Make sure MongoDB is running locally or use MongoDB Atlas.

### 4. Run Server
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout
- `GET /api/auth/verify` - Verify token

### Farmers
- `GET /api/farmers/:id` - Get farmer profile
- `PUT /api/farmers/:id` - Update farmer profile
- `GET /api/farmers/:id/dashboard` - Dashboard data
- `GET /api/farmers/:id/farm-data` - Farm records
- `POST /api/farmers/:id/farm-data` - Add farm record
- `GET /api/farmers/:id/loans` - Get loans

### SACCO
- `GET /api/sacco/farmers` - List all farmers
- `GET /api/sacco/farmers/:id` - Farmer details
- `GET /api/sacco/dashboard` - SACCO stats
- `POST /api/sacco/loans/:loanId/decision` - Approve/reject loan
- `GET /api/sacco/loans` - Get all loans

### Admin
- `GET /api/admin/stats` - Platform statistics

### Data
- `GET /api/data/weather/:county` - Weather data
- `POST /api/data/weather` - Add weather data

### Reports
- `GET /api/reports/portfolio` - Portfolio summary

## Database Models

- **Farmer** - Farmer profiles and metadata
- **FarmData** - Planting, yields, and farm activities
- **Loan** - Loan applications and repayments
- **WeatherData** - Weather snapshots and forecasts

## Testing

Run the backend with sample data:
```bash
npm run dev
```

Visit `http://localhost:5000` to see API documentation.
