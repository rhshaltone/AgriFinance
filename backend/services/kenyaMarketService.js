/**
 * Kenya Market Prices Service
 * Provides real-time local crop prices and regional market demand
 * 
 * Data Sources:
 * - NAFIS (Kenya National Farmers Information Service)
 * - Ministry of Agriculture
 * - WFP VAM (Food price monitoring)
 * 
 * Note: Currently using mock data. Replace with actual API when available.
 */

const axios = require('axios');

// Major markets in Kenya
const MARKETS = {
  nairobi: { name: 'Nairobi', region: 'Nairobi', type: 'urban' },
  nakuru: { name: 'Nakuru', region: 'Rift Valley', type: 'mixed' },
  eldoret: { name: 'Eldoret', region: 'Rift Valley', type: 'agricultural' },
  mombasa: { name: 'Mombasa', region: 'Coast', type: 'urban' },
  kisumu: { name: 'Kisumu', region: 'Nyanza', type: 'mixed' },
  meru: { name: 'Meru', region: 'Eastern', type: 'agricultural' },
  kitale: { name: 'Kitale', region: 'Rift Valley', type: 'agricultural' }
};

// Mock market prices (KES)
const MOCK_PRICES = {
  nairobi: {
    maize: { buying: 4200, selling: 4800, unit: '90kg bag', quality: 'Grade 1' },
    beans: { buying: 9000, selling: 10500, unit: '90kg bag', quality: 'Mixed' },
    wheat: { buying: 4500, selling: 5200, unit: '90kg bag', quality: 'Grade 1' },
    potatoes: { buying: 2800, selling: 3500, unit: '50kg bag', quality: 'Mixed' },
    rice: { buying: 8500, selling: 9800, unit: '50kg bag', quality: 'Pishori' }
  },
  nakuru: {
    maize: { buying: 3800, selling: 4200, unit: '90kg bag', quality: 'Grade 1' },
    beans: { buying: 8500, selling: 9200, unit: '90kg bag', quality: 'Mixed' },
    wheat: { buying: 4300, selling: 4900, unit: '90kg bag', quality: 'Grade 1' },
    potatoes: { buying: 2400, selling: 3000, unit: '50kg bag', quality: 'Mixed' }
  },
  eldoret: {
    maize: { buying: 3600, selling: 4000, unit: '90kg bag', quality: 'Grade 1' },
    beans: { buying: 8200, selling: 8900, unit: '90kg bag', quality: 'Mixed' },
    wheat: { buying: 4100, selling: 4700, unit: '90kg bag', quality: 'Grade 1' }
  },
  mombasa: {
    maize: { buying: 4500, selling: 5100, unit: '90kg bag', quality: 'Grade 1' },
    beans: { buying: 9500, selling: 11000, unit: '90kg bag', quality: 'Mixed' },
    rice: { buying: 8800, selling: 10200, unit: '50kg bag', quality: 'Pishori' }
  }
};

// Mock demand levels by region and crop
const DEMAND_DATA = {
  'Rift Valley': { maize: 'high', wheat: 'high', potatoes: 'medium', beans: 'medium' },
  'Nairobi': { maize: 'high', beans: 'high', rice: 'high', potatoes: 'medium' },
  'Coast': { maize: 'medium', rice: 'high', beans: 'medium' },
  'Eastern': { maize: 'high', beans: 'high', potatoes: 'medium' },
  'Nyanza': { maize: 'medium', beans: 'high', rice: 'medium' }
};

/**
 * Get current market prices for a specific market
 * @param {string} marketName - Market name (e.g., 'nakuru', 'nairobi')
 * @returns {Promise<Object>} Market prices
 */
async function getMarketPrices(marketName) {
  const marketKey = marketName.toLowerCase();
  const market = MARKETS[marketKey];
  
  if (!market) {
    throw new Error(`Unknown market: ${marketName}`);
  }

  // TODO: Replace with actual API call when available
  const prices = MOCK_PRICES[marketKey] || MOCK_PRICES.nairobi;

  return {
    success: true,
    source: 'mock',
    data: {
      market: market.name,
      region: market.region,
      date: new Date().toISOString().split('T')[0],
      prices: Object.entries(prices).map(([crop, data]) => ({
        crop,
        buyingPrice: data.buying,
        sellingPrice: data.selling,
        averagePrice: Math.round((data.buying + data.selling) / 2),
        unit: data.unit,
        quality: data.quality,
        currency: 'KES'
      })),
      lastUpdated: new Date().toISOString()
    }
  };
}

/**
 * Get price for a specific crop in a specific market
 * @param {string} cropName - Crop name (e.g., 'maize', 'beans')
 * @param {string} marketName - Market name (e.g., 'nakuru')
 * @returns {Promise<Object>} Crop price data
 */
async function getCropPrice(cropName, marketName = 'nairobi') {
  const marketKey = marketName.toLowerCase();
  const cropKey = cropName.toLowerCase();
  const market = MARKETS[marketKey];

  if (!market) {
    throw new Error(`Unknown market: ${marketName}`);
  }

  const priceData = MOCK_PRICES[marketKey]?.[cropKey] || MOCK_PRICES.nairobi[cropKey];

  if (!priceData) {
    return {
      success: false,
      error: `No price data for ${cropName} in ${marketName}`,
      data: null
    };
  }

  return {
    success: true,
    source: 'mock',
    data: {
      crop: cropName,
      market: market.name,
      region: market.region,
      buyingPrice: priceData.buying,
      sellingPrice: priceData.selling,
      averagePrice: Math.round((priceData.buying + priceData.selling) / 2),
      unit: priceData.unit,
      quality: priceData.quality,
      currency: 'KES',
      date: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString()
    }
  };
}

/**
 * Get regional demand level for a crop
 * @param {string} cropName - Crop name
 * @param {string} region - Region name
 * @returns {Promise<Object>} Demand data
 */
async function getRegionalDemand(cropName, region) {
  const cropKey = cropName.toLowerCase();
  const demandLevel = DEMAND_DATA[region]?.[cropKey] || 'medium';

  return {
    success: true,
    source: 'mock',
    data: {
      crop: cropName,
      region: region,
      demandLevel: demandLevel,
      description: getDemandDescription(demandLevel),
      lastUpdated: new Date().toISOString()
    }
  };
}

/**
 * Compare prices across multiple markets
 * @param {string} cropName - Crop name
 * @param {Array<string>} marketNames - Array of market names (optional)
 * @returns {Promise<Object>} Price comparison
 */
async function comparePricesAcrossMarkets(cropName, marketNames = null) {
  const marketsToCheck = marketNames || Object.keys(MARKETS);
  const cropKey = cropName.toLowerCase();

  const comparisons = [];

  for (const marketKey of marketsToCheck) {
    const market = MARKETS[marketKey];
    if (!market) continue;

    const priceData = MOCK_PRICES[marketKey]?.[cropKey];
    if (!priceData) continue;

    comparisons.push({
      market: market.name,
      region: market.region,
      buyingPrice: priceData.buying,
      sellingPrice: priceData.selling,
      averagePrice: Math.round((priceData.buying + priceData.selling) / 2),
      unit: priceData.unit
    });
  }

  // Sort by average price (lowest to highest)
  comparisons.sort((a, b) => a.averagePrice - b.averagePrice);

  const lowestPrice = comparisons[0];
  const highestPrice = comparisons[comparisons.length - 1];
  const avgPrice = Math.round(
    comparisons.reduce((sum, c) => sum + c.averagePrice, 0) / comparisons.length
  );

  return {
    success: true,
    crop: cropName,
    count: comparisons.length,
    summary: {
      lowestPrice: { market: lowestPrice.market, price: lowestPrice.averagePrice },
      highestPrice: { market: highestPrice.market, price: highestPrice.averagePrice },
      averagePrice: avgPrice,
      priceSpread: highestPrice.averagePrice - lowestPrice.averagePrice,
      currency: 'KES'
    },
    markets: comparisons,
    lastUpdated: new Date().toISOString()
  };
}

/**
 * Get best market to sell a crop (highest buying price)
 * @param {string} cropName - Crop name
 * @returns {Promise<Object>} Best market data
 */
async function getBestMarketToSell(cropName) {
  const comparison = await comparePricesAcrossMarkets(cropName);
  
  const bestMarket = comparison.markets.reduce((best, current) => {
    return current.buyingPrice > best.buyingPrice ? current : best;
  });

  return {
    success: true,
    crop: cropName,
    recommendation: {
      market: bestMarket.market,
      region: bestMarket.region,
      buyingPrice: bestMarket.buyingPrice,
      unit: bestMarket.unit,
      advantage: `Best price - ${Math.round((bestMarket.buyingPrice / comparison.summary.averagePrice - 1) * 100)}% above average`,
      currency: 'KES'
    },
    lastUpdated: new Date().toISOString()
  };
}

/**
 * Get price volatility indicator
 * @param {string} cropName - Crop name
 * @returns {Promise<Object>} Volatility data
 */
async function getPriceVolatility(cropName) {
  const comparison = await comparePricesAcrossMarkets(cropName);
  
  const prices = comparison.markets.map(m => m.averagePrice);
  const mean = prices.reduce((sum, p) => sum + p, 0) / prices.length;
  const variance = prices.reduce((sum, p) => sum + Math.pow(p - mean, 2), 0) / prices.length;
  const stdDev = Math.sqrt(variance);
  const cv = (stdDev / mean) * 100; // Coefficient of variation

  let volatility;
  if (cv < 10) volatility = 'low';
  else if (cv < 20) volatility = 'medium';
  else volatility = 'high';

  return {
    success: true,
    crop: cropName,
    volatility: volatility,
    statistics: {
      mean: Math.round(mean),
      standardDeviation: Math.round(stdDev),
      coefficientOfVariation: cv.toFixed(2),
      priceRange: {
        min: Math.min(...prices),
        max: Math.max(...prices)
      }
    },
    interpretation: getVolatilityInterpretation(volatility),
    lastUpdated: new Date().toISOString()
  };
}

/**
 * Helper: Get demand description
 */
function getDemandDescription(level) {
  const descriptions = {
    high: 'Strong demand - Good market conditions for selling',
    medium: 'Moderate demand - Stable market conditions',
    low: 'Weak demand - Consider alternative crops or markets'
  };
  return descriptions[level] || descriptions.medium;
}

/**
 * Helper: Get volatility interpretation
 */
function getVolatilityInterpretation(volatility) {
  const interpretations = {
    low: 'Stable prices across markets - Predictable income',
    medium: 'Moderate price variation - Some market shopping beneficial',
    high: 'High price variation - Significant gains possible with market selection'
  };
  return interpretations[volatility] || interpretations.medium;
}

/**
 * Get all available markets
 * @returns {Object} List of markets
 */
function getAllMarkets() {
  return {
    success: true,
    count: Object.keys(MARKETS).length,
    markets: Object.entries(MARKETS).map(([key, data]) => ({
      id: key,
      ...data
    }))
  };
}

module.exports = {
  getMarketPrices,
  getCropPrice,
  getRegionalDemand,
  comparePricesAcrossMarkets,
  getBestMarketToSell,
  getPriceVolatility,
  getAllMarkets,
  MARKETS
};
