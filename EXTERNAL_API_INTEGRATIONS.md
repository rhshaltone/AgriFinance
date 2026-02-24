# 🌍 External API Integrations Guide

## Overview
This document outlines the integration of three critical data sources for enhanced credit scoring and agricultural insights:

1. **FAO API** - Global market prices and crop data
2. **Google Earth Engine** - Satellite imagery, NDVI, and yield prediction
3. **Kenya Market Prices API** - Local crop prices and regional demand

---

## 1. 🌾 FAO (Food and Agriculture Organization) API

### Purpose
- Access global agricultural commodity prices
- Historical crop production data
- Food security indicators
- Trade statistics

### API Details
**Base URL**: `https://fenixservices.fao.org/faostat/api/v1/en`

**Available Endpoints**:
- `/data/{domain}` - Get data for specific domain (prices, production, trade)
- `/definitions/domain` - List all available domains
- `/codes/{dimension}` - Get dimension codes

**Authentication**: API Key (free registration required)

**Key Domains**:
- `PP` - Producer Prices
- `QCL` - Crops and livestock products
- `TM` - Trade Matrix
- `FBS` - Food Balance Sheets

### Request Example
```javascript
GET https://fenixservices.fao.org/faostat/api/v1/en/data/PP
?area=114&element=5532&item=15&year=2020
```

**Parameters**:
- `area`: 114 (Kenya)
- `element`: 5532 (Producer Price)
- `item`: Crop code (e.g., 15 = Wheat, 56 = Maize)
- `year`: Year or year range

### Response Format
```json
{
  "data": [
    {
      "Area": "Kenya",
      "Item": "Maize",
      "Element": "Producer Price (USD/tonne)",
      "Year": 2020,
      "Value": 250.5,
      "Unit": "USD/tonne"
    }
  ]
}
```

### Rate Limits
- 1000 requests/day (free tier)
- 100 requests/hour

### Setup
1. Register at https://www.fao.org/faostat/en/#data
2. Get API key
3. Add to `.env`: `FAO_API_KEY=your_key_here`

---

## 2. 🛰️ Google Earth Engine API

### Purpose
- Satellite imagery analysis
- NDVI (Normalized Difference Vegetation Index)
- Crop health monitoring
- Yield prediction based on vegetation data
- Historical land use patterns

### API Details
**Documentation**: https://developers.google.com/earth-engine

**Authentication**: Service Account (OAuth 2.0)

**Key Features**:
- Access to Landsat, Sentinel, MODIS satellites
- 40+ years of satellite imagery
- Cloud-based geospatial analysis
- Pre-computed indices (NDVI, EVI, SAVI)

### Available Datasets
1. **Sentinel-2** - High resolution (10m), updated every 5 days
2. **Landsat 8/9** - 30m resolution, 16-day revisit
3. **MODIS** - Daily global coverage, 250m-1km resolution
4. **Climate Data** - Rainfall, temperature, soil moisture

### NDVI Calculation
```javascript
// NDVI = (NIR - Red) / (NIR + Red)
// Range: -1 to +1
// Interpretation:
// < 0.2: Bare soil, urban areas
// 0.2-0.3: Sparse vegetation
// 0.3-0.6: Moderate vegetation
// > 0.6: Dense healthy vegetation
```

### Setup Process
1. **Create Google Cloud Project**
   - Go to https://console.cloud.google.com/
   - Create new project

2. **Enable Earth Engine API**
   - Navigate to APIs & Services
   - Enable "Earth Engine API"

3. **Create Service Account**
   - Go to IAM & Admin > Service Accounts
   - Create account with "Earth Engine Resource Writer" role
   - Download JSON key file

4. **Register for Earth Engine**
   - Visit https://signup.earthengine.google.com/
   - Register project
   - Wait for approval (usually 1-2 days)

5. **Add to `.env`**
   ```
   GOOGLE_EARTH_ENGINE_KEY_PATH=./google-earth-engine-key.json
   GOOGLE_CLOUD_PROJECT_ID=your-project-id
   ```

### JavaScript SDK
```bash
npm install @google/earthengine
```

### Example: Get NDVI for a Farm
```javascript
const ee = require('@google/earthengine');

// Authenticate
const privateKey = require('./google-earth-engine-key.json');
ee.data.authenticateViaPrivateKey(privateKey, () => {
  ee.initialize(null, null, () => {
    // Define farm location
    const farmLocation = ee.Geometry.Point([36.8219, -1.2921]); // Nairobi
    
    // Get Sentinel-2 imagery (last 30 days)
    const collection = ee.ImageCollection('COPERNICUS/S2_SR')
      .filterBounds(farmLocation)
      .filterDate('2024-09-01', '2024-10-01')
      .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20));
    
    // Calculate NDVI
    const addNDVI = (image) => {
      const ndvi = image.normalizedDifference(['B8', 'B4']).rename('NDVI');
      return image.addBands(ndvi);
    };
    
    const withNDVI = collection.map(addNDVI);
    const meanNDVI = withNDVI.select('NDVI').mean();
    
    // Get NDVI value at farm location
    meanNDVI.reduceRegion({
      reducer: ee.Reducer.mean(),
      geometry: farmLocation,
      scale: 10
    }).evaluate((result) => {
      console.log('NDVI:', result.NDVI);
    });
  });
});
```

### Rate Limits
- Free tier: 50,000 requests/day
- Commercial: Custom limits

---

## 3. 🇰🇪 Kenya Market Prices API

### Purpose
- Real-time local crop prices
- Regional market demand
- Price trends and forecasts
- Market location data

### API Options

#### Option A: Kenya National Farmers Information Service (NAFIS)
**Website**: https://www.nafis.go.ke/

**Features**:
- Daily market prices
- 100+ markets across Kenya
- 50+ agricultural commodities
- Weather information

**Note**: No official public API documented. Options:
1. Contact NAFIS for API access
2. Use web scraping (with permission)
3. Partner with data providers

#### Option B: Ministry of Agriculture API
**Contact**: ICT Department, Ministry of Agriculture
- May provide partner access
- Real-time market data
- Historical price trends

#### Option C: Third-Party Aggregators

1. **Esoko** (https://esoko.com/)
   - Market price SMS/API services
   - Covers Kenya and East Africa
   - Commercial service

2. **M-Farm** (http://www.mfarm.co.ke/)
   - Crowdsourced market prices
   - SMS-based system
   - May have API for partners

### Mock API Structure (for development)
```javascript
// Endpoint: GET /api/market-prices
{
  "success": true,
  "data": {
    "market": "Nakuru",
    "date": "2024-10-29",
    "prices": [
      {
        "crop": "Maize",
        "unit": "90kg bag",
        "buyingPrice": 3800,
        "sellingPrice": 4200,
        "currency": "KES",
        "quality": "Grade 1"
      },
      {
        "crop": "Beans",
        "unit": "90kg bag",
        "buyingPrice": 8500,
        "sellingPrice": 9200,
        "currency": "KES",
        "quality": "Mixed"
      }
    ]
  }
}
```

### Alternative: Open Data Sources
1. **World Food Programme - VAM**
   - API: https://dataviz.vam.wfp.org/
   - Food price data for Kenya
   - Free access

2. **Kenya Open Data Portal**
   - https://www.opendata.go.ke/
   - Agricultural statistics
   - Market price datasets (downloadable)

---

## 🏗️ Implementation Strategy

### Phase 1: Setup & Authentication (Week 1)
- [ ] Register for FAO API
- [ ] Setup Google Cloud & Earth Engine
- [ ] Identify Kenya market data source
- [ ] Store API keys securely in `.env`

### Phase 2: Service Layer (Week 2)
- [ ] Create `faoService.js` - FAO data fetching
- [ ] Create `earthEngineService.js` - Satellite & NDVI
- [ ] Create `kenyaMarketService.js` - Local prices
- [ ] Implement caching strategy (Redis or MongoDB)

### Phase 3: Data Models (Week 2)
- [ ] `MarketPrice` model - Store price history
- [ ] `SatelliteData` model - Store NDVI readings
- [ ] `CropData` model - Store crop production data

### Phase 4: Integration (Week 3)
- [ ] Update credit scoring to use real data
- [ ] Create aggregation endpoints
- [ ] Build dashboard APIs
- [ ] Add scheduled jobs for data refresh

### Phase 5: Testing & Optimization (Week 4)
- [ ] Test all API integrations
- [ ] Optimize caching strategy
- [ ] Monitor API usage and costs
- [ ] Create fallback mechanisms

---

## 📊 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   External Data Sources                  │
├──────────────┬──────────────────┬───────────────────────┤
│   FAO API    │  Google Earth    │  Kenya Market Prices  │
│              │    Engine API    │         API           │
└──────┬───────┴────────┬─────────┴───────────┬───────────┘
       │                │                     │
       ▼                ▼                     ▼
┌─────────────────────────────────────────────────────────┐
│              Service Layer (Node.js)                     │
│  ┌───────────┐  ┌────────────┐  ┌──────────────────┐   │
│  │ FAO       │  │ Earth      │  │ Kenya Market     │   │
│  │ Service   │  │ Engine Svc │  │ Service          │   │
│  └─────┬─────┘  └──────┬─────┘  └────────┬─────────┘   │
└────────┼────────────────┼─────────────────┼─────────────┘
         │                │                 │
         ▼                ▼                 ▼
┌─────────────────────────────────────────────────────────┐
│               Caching Layer (MongoDB)                    │
│  ┌────────────┐ ┌──────────────┐ ┌──────────────────┐  │
│  │ Market     │ │ Satellite    │ │ Crop Data        │  │
│  │ Price      │ │ Data         │ │                  │  │
│  └─────┬──────┘ └──────┬───────┘ └────────┬─────────┘  │
└────────┼────────────────┼─────────────────┼─────────────┘
         │                │                 │
         └────────────────┴─────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│            Credit Scoring Engine + Dashboards            │
│  - Enhanced risk assessment                              │
│  - Market-aware loan sizing                              │
│  - Yield prediction integration                          │
│  - Real-time crop health monitoring                      │
└─────────────────────────────────────────────────────────┘
```

---

## 💰 Cost Estimation

### FAO API
- **Cost**: FREE
- **Limits**: 1000 requests/day

### Google Earth Engine
- **Development**: FREE
- **Commercial**: 
  - $0.002 per 1000 API calls
  - ~$200-500/month for active monitoring
  - Estimated: **$300/month** for 150k requests

### Kenya Market Prices
- **NAFIS**: FREE (if API access granted)
- **Esoko**: ~$500-1000/month (commercial)
- **Alternative**: FREE (open data sources)

**Total Estimated Monthly Cost**: $300-800

---

## 🔐 Security Best Practices

1. **Never commit API keys**
   ```bash
   # .gitignore
   .env
   google-earth-engine-key.json
   ```

2. **Use environment variables**
   ```javascript
   const FAO_API_KEY = process.env.FAO_API_KEY;
   ```

3. **Rotate keys regularly**
   - Every 90 days minimum
   - Immediately if compromised

4. **Implement rate limiting**
   - Protect against quota exhaustion
   - Cache aggressively

5. **Monitor API usage**
   - Track requests and costs
   - Set up alerts for anomalies

---

## 📈 Use Cases in Credit Scoring

### 1. Market Price Integration
```javascript
// Adjust loan amount based on current market prices
const cropPrice = await getMarketPrice('Maize', 'Nakuru');
const expectedRevenue = farmYield * cropPrice;
const loanAmount = expectedRevenue * 0.6; // 60% LTV
```

### 2. NDVI-Based Yield Prediction
```javascript
// Use NDVI to predict yield and adjust credit score
const ndvi = await getNDVIForFarm(farmLocation);
if (ndvi > 0.6) {
  creditScore += 10; // Healthy crops = lower risk
} else if (ndvi < 0.3) {
  creditScore -= 15; // Poor vegetation = higher risk
}
```

### 3. Regional Market Demand
```javascript
// Factor in local demand for farmer's crops
const demand = await getRegionalDemand(cropType, region);
if (demand === 'high') {
  creditScore += 5; // Easy to sell = lower risk
}
```

---

## 🧪 Testing Strategy

### Mock Data (Development)
1. Create mock responses for all APIs
2. Test business logic without API calls
3. Use feature flags to switch to real APIs

### Sandbox Testing
1. Use test endpoints where available
2. Limit requests during development
3. Monitor quota usage

### Production Testing
1. Start with small data requests
2. Gradually scale up
3. Implement circuit breakers
4. Have fallback mechanisms

---

## 📚 Additional Resources

### FAO
- API Docs: https://www.fao.org/faostat/en/#data
- Data Definitions: https://fenixservices.fao.org/faostat/api/v1/en/definitions/domain

### Google Earth Engine
- Get Started: https://developers.google.com/earth-engine/guides/getstarted
- Dataset Catalog: https://developers.google.com/earth-engine/datasets
- Code Editor: https://code.earthengine.google.com/
- Community: https://groups.google.com/g/google-earth-engine-developers

### Kenya Agriculture
- Ministry of Agriculture: https://kilimo.go.ke/
- NAFIS: https://www.nafis.go.ke/
- Kenya Open Data: https://www.opendata.go.ke/

---

## 🚀 Next Steps

1. **Immediate**: Register for API access (FAO, Google Earth Engine)
2. **This Week**: Build service layer with mock data
3. **Next Week**: Integrate real APIs with caching
4. **Week 3**: Update credit scoring algorithm
5. **Week 4**: Build dashboards and monitoring

**Questions? Need API access help? Let me know!**
