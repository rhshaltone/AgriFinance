const axios = require('axios');

/**
 * FAO (Food and Agriculture Organization) API Service
 * Provides access to global crop data and market prices
 * 
 * Base URL: https://fenixservices.fao.org/faostat/api/v1/en
 * Authentication: API Key (set FAO_API_KEY in .env)
 * Rate Limit: 1000 requests/day
 */

const FAO_BASE_URL = 'https://fenixservices.fao.org/faostat/api/v1/en';
const FAO_API_KEY = process.env.FAO_API_KEY;
const USE_MOCK_DATA = !FAO_API_KEY || process.env.USE_MOCK_FAO === 'true';

// Kenya area code in FAO system
const KENYA_AREA_CODE = 114;

// Crop item codes (FAO standard)
const CROP_CODES = {
  maize: 56,
  wheat: 15,
  rice: 27,
  beans: 176,
  potatoes: 116,
  tea: 667,
  coffee: 656,
  sugarcane: 157,
  bananas: 486,
  cassava: 125
};

/**
 * Mock data for development/testing
 */
const MOCK_PRODUCER_PRICES = {
  maize: { price: 280, unit: 'USD/tonne', year: 2024 },
  wheat: { price: 350, unit: 'USD/tonne', year: 2024 },
  rice: { price: 520, unit: 'USD/tonne', year: 2024 },
  beans: { price: 890, unit: 'USD/tonne', year: 2024 },
  potatoes: { price: 210, unit: 'USD/tonne', year: 2024 },
  tea: { price: 2500, unit: 'USD/tonne', year: 2024 },
  coffee: { price: 3200, unit: 'USD/tonne', year: 2024 }
};

const MOCK_PRODUCTION_DATA = {
  maize: { production: 3200000, unit: 'tonnes', year: 2024 },
  wheat: { production: 450000, unit: 'tonnes', year: 2024 },
  rice: { production: 120000, unit: 'tonnes', year: 2024 },
  beans: { production: 600000, unit: 'tonnes', year: 2024 }
};

/**
 * Get producer prices for a specific crop in Kenya
 * @param {string} cropName - Crop name (e.g., 'maize', 'wheat')
 * @param {number} year - Year (default: current year)
 * @returns {Promise<Object>} Price data
 */
async function getProducerPrice(cropName, year = new Date().getFullYear()) {
  const cropNameLower = cropName.toLowerCase();
  
  if (USE_MOCK_DATA) {
    return {
      success: true,
      source: 'mock',
      data: {
        crop: cropName,
        area: 'Kenya',
        year,
        price: MOCK_PRODUCER_PRICES[cropNameLower]?.price || 300,
        unit: MOCK_PRODUCER_PRICES[cropNameLower]?.unit || 'USD/tonne',
        lastUpdated: new Date().toISOString()
      }
    };
  }

  try {
    const itemCode = CROP_CODES[cropNameLower];
    if (!itemCode) {
      throw new Error(`Unknown crop: ${cropName}`);
    }

    const response = await axios.get(`${FAO_BASE_URL}/data/PP`, {
      params: {
        area: KENYA_AREA_CODE,
        element: 5532, // Producer Price element code
        item: itemCode,
        year: year,
        api_key: FAO_API_KEY
      },
      timeout: 10000
    });

    const data = response.data?.data?.[0];
    
    return {
      success: true,
      source: 'fao',
      data: {
        crop: cropName,
        area: data?.Area || 'Kenya',
        year: data?.Year || year,
        price: parseFloat(data?.Value) || null,
        unit: data?.Unit || 'USD/tonne',
        lastUpdated: new Date().toISOString()
      }
    };

  } catch (error) {
    console.error('FAO API Error:', error.message);
    
    // Fallback to mock data on error
    return {
      success: false,
      source: 'mock_fallback',
      error: error.message,
      data: {
        crop: cropName,
        area: 'Kenya',
        year,
        price: MOCK_PRODUCER_PRICES[cropNameLower]?.price || 300,
        unit: MOCK_PRODUCER_PRICES[cropNameLower]?.unit || 'USD/tonne',
        lastUpdated: new Date().toISOString()
      }
    };
  }
}

/**
 * Get production statistics for a crop
 * @param {string} cropName - Crop name
 * @param {number} year - Year
 * @returns {Promise<Object>} Production data
 */
async function getProductionData(cropName, year = new Date().getFullYear()) {
  const cropNameLower = cropName.toLowerCase();
  
  if (USE_MOCK_DATA) {
    return {
      success: true,
      source: 'mock',
      data: {
        crop: cropName,
        area: 'Kenya',
        year,
        production: MOCK_PRODUCTION_DATA[cropNameLower]?.production || 1000000,
        unit: MOCK_PRODUCTION_DATA[cropNameLower]?.unit || 'tonnes',
        lastUpdated: new Date().toISOString()
      }
    };
  }

  try {
    const itemCode = CROP_CODES[cropNameLower];
    if (!itemCode) {
      throw new Error(`Unknown crop: ${cropName}`);
    }

    const response = await axios.get(`${FAO_BASE_URL}/data/QCL`, {
      params: {
        area: KENYA_AREA_CODE,
        element: 5510, // Production element code
        item: itemCode,
        year: year,
        api_key: FAO_API_KEY
      },
      timeout: 10000
    });

    const data = response.data?.data?.[0];
    
    return {
      success: true,
      source: 'fao',
      data: {
        crop: cropName,
        area: data?.Area || 'Kenya',
        year: data?.Year || year,
        production: parseFloat(data?.Value) || null,
        unit: data?.Unit || 'tonnes',
        lastUpdated: new Date().toISOString()
      }
    };

  } catch (error) {
    console.error('FAO API Error:', error.message);
    
    return {
      success: false,
      source: 'mock_fallback',
      error: error.message,
      data: {
        crop: cropName,
        area: 'Kenya',
        year,
        production: MOCK_PRODUCTION_DATA[cropNameLower]?.production || 1000000,
        unit: MOCK_PRODUCTION_DATA[cropNameLower]?.unit || 'tonnes',
        lastUpdated: new Date().toISOString()
      }
    };
  }
}

/**
 * Get multiple crop prices at once
 * @param {Array<string>} cropNames - Array of crop names
 * @param {number} year - Year
 * @returns {Promise<Object>} Batch price data
 */
async function getBatchPrices(cropNames, year = new Date().getFullYear()) {
  const results = await Promise.all(
    cropNames.map(crop => getProducerPrice(crop, year))
  );

  return {
    success: true,
    count: results.length,
    data: results.map(r => r.data)
  };
}

/**
 * Get historical price trend for a crop
 * @param {string} cropName - Crop name
 * @param {number} startYear - Start year
 * @param {number} endYear - End year
 * @returns {Promise<Object>} Historical price data
 */
async function getPriceTrend(cropName, startYear, endYear = new Date().getFullYear()) {
  const years = [];
  for (let year = startYear; year <= endYear; year++) {
    years.push(year);
  }

  const results = await Promise.all(
    years.map(year => getProducerPrice(cropName, year))
  );

  return {
    success: true,
    crop: cropName,
    period: { start: startYear, end: endYear },
    data: results.map(r => ({
      year: r.data.year,
      price: r.data.price,
      unit: r.data.unit
    }))
  };
}

/**
 * Calculate price trend (increasing, decreasing, stable)
 * @param {string} cropName - Crop name
 * @returns {Promise<Object>} Trend analysis
 */
async function analyzePriceTrend(cropName) {
  const currentYear = new Date().getFullYear();
  const trend = await getPriceTrend(cropName, currentYear - 2, currentYear);
  
  const prices = trend.data.map(d => d.price).filter(p => p !== null);
  
  if (prices.length < 2) {
    return {
      crop: cropName,
      trend: 'insufficient_data',
      direction: null,
      change: null
    };
  }

  const firstPrice = prices[0];
  const lastPrice = prices[prices.length - 1];
  const percentChange = ((lastPrice - firstPrice) / firstPrice) * 100;

  let direction;
  if (percentChange > 5) direction = 'increasing';
  else if (percentChange < -5) direction = 'decreasing';
  else direction = 'stable';

  return {
    crop: cropName,
    trend: direction,
    percentChange: percentChange.toFixed(2),
    period: `${currentYear - 2}-${currentYear}`,
    currentPrice: lastPrice,
    unit: trend.data[trend.data.length - 1]?.unit
  };
}

module.exports = {
  getProducerPrice,
  getProductionData,
  getBatchPrices,
  getPriceTrend,
  analyzePriceTrend,
  CROP_CODES
};
