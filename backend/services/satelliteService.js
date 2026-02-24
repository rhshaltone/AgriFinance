/**
 * Satellite & NDVI Service
 * Provides crop health monitoring and yield prediction using satellite data
 * 
 * Data Sources:
 * - Google Earth Engine (Sentinel-2, Landsat, MODIS)
 * - NASA MODIS
 * - ESA Copernicus
 * 
 * Note: Currently using mock data and simple calculations.
 * For production, integrate with Google Earth Engine API.
 * 
 * Setup Guide:
 * 1. Create Google Cloud Project
 * 2. Enable Earth Engine API
 * 3. Create Service Account
 * 4. Download JSON key
 * 5. Set GOOGLE_EARTH_ENGINE_KEY_PATH in .env
 * 6. Install: npm install @google/earthengine
 */

// NDVI Ranges and Interpretations
const NDVI_RANGES = {
  bare_soil: { min: -1, max: 0.1, health: 'none', description: 'Bare soil or water' },
  sparse: { min: 0.1, max: 0.3, health: 'poor', description: 'Sparse vegetation' },
  moderate: { min: 0.3, max: 0.6, health: 'moderate', description: 'Moderate vegetation' },
  healthy: { min: 0.6, max: 0.8, health: 'good', description: 'Healthy dense vegetation' },
  very_healthy: { min: 0.8, max: 1.0, health: 'excellent', description: 'Very healthy dense vegetation' }
};

/**
 * Generate realistic mock NDVI based on location and time
 * @param {number} latitude 
 * @param {number} longitude 
 * @param {Date} date 
 * @returns {number} NDVI value between -1 and 1
 */
function generateMockNDVI(latitude, longitude, date = new Date()) {
  // Base NDVI from location (simulate regional differences)
  const locationBase = (Math.sin(latitude * Math.PI / 180) + 1) / 2; // 0 to 1
  
  // Seasonal variation (Kenya has two rainy seasons)
  const month = date.getMonth() + 1;
  let seasonalFactor = 0.7; // Default
  
  // Long rains (March-May): Higher NDVI
  if (month >= 3 && month <= 5) {
    seasonalFactor = 0.95;
  }
  // Short rains (October-December): Moderate NDVI
  else if (month >= 10 && month <= 12) {
    seasonalFactor = 0.85;
  }
  // Dry seasons: Lower NDVI
  else {
    seasonalFactor = 0.6;
  }
  
  // Add some randomness
  const randomVariation = (Math.random() * 0.2) - 0.1; // -0.1 to +0.1
  
  const ndvi = (locationBase * seasonalFactor) + randomVariation;
  
  // Clamp between 0.2 and 0.9 (typical agricultural range)
  return Math.max(0.2, Math.min(0.9, ndvi));
}

/**
 * Get NDVI interpretation
 * @param {number} ndvi - NDVI value
 * @returns {Object} Interpretation
 */
function interpretNDVI(ndvi) {
  for (const [key, range] of Object.entries(NDVI_RANGES)) {
    if (ndvi >= range.min && ndvi < range.max) {
      return {
        category: key,
        health: range.health,
        description: range.description,
        score: Math.round(((ndvi - range.min) / (range.max - range.min)) * 100)
      };
    }
  }
  
  // Very high NDVI (above 0.8)
  return {
    category: 'very_healthy',
    health: 'excellent',
    description: 'Very healthy dense vegetation',
    score: 100
  };
}

/**
 * Get NDVI data for a farm location
 * @param {number} latitude - Farm latitude
 * @param {number} longitude - Farm longitude
 * @param {Object} options - Options (startDate, endDate, cloudCover)
 * @returns {Promise<Object>} NDVI data
 */
async function getFarmNDVI(latitude, longitude, options = {}) {
  const {
    startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
    endDate = new Date(),
    cloudCover = 20
  } = options;

  // TODO: Replace with actual Google Earth Engine API call
  // For now, generate mock data
  
  const ndvi = generateMockNDVI(latitude, longitude, endDate);
  const interpretation = interpretNDVI(ndvi);

  return {
    success: true,
    source: 'mock',
    data: {
      location: { latitude, longitude },
      period: {
        start: startDate.toISOString().split('T')[0],
        end: endDate.toISOString().split('T')[0]
      },
      ndvi: parseFloat(ndvi.toFixed(3)),
      interpretation: interpretation,
      cloudCoverPercentage: Math.random() * cloudCover,
      satellite: 'Sentinel-2 (Simulated)',
      resolution: '10m',
      lastUpdated: new Date().toISOString()
    }
  };
}

/**
 * Get historical NDVI trend for a farm
 * @param {number} latitude - Farm latitude
 * @param {number} longitude - Farm longitude
 * @param {number} months - Number of months to look back
 * @returns {Promise<Object>} Historical NDVI data
 */
async function getNDVITrend(latitude, longitude, months = 6) {
  const trend = [];
  const now = new Date();
  
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setMonth(date.getMonth() - i);
    
    const ndvi = generateMockNDVI(latitude, longitude, date);
    
    trend.push({
      date: date.toISOString().split('T')[0],
      month: date.toLocaleString('default', { month: 'short', year: 'numeric' }),
      ndvi: parseFloat(ndvi.toFixed(3)),
      health: interpretNDVI(ndvi).health
    });
  }

  // Calculate trend direction
  const firstNDVI = trend[0].ndvi;
  const lastNDVI = trend[trend.length - 1].ndvi;
  const percentChange = ((lastNDVI - firstNDVI) / firstNDVI) * 100;
  
  let trendDirection;
  if (percentChange > 10) trendDirection = 'improving';
  else if (percentChange < -10) trendDirection = 'declining';
  else trendDirection = 'stable';

  return {
    success: true,
    source: 'mock',
    data: {
      location: { latitude, longitude },
      period: `${trend[0].month} - ${trend[trend.length - 1].month}`,
      trend: trendDirection,
      percentChange: percentChange.toFixed(2),
      averageNDVI: (trend.reduce((sum, t) => sum + t.ndvi, 0) / trend.length).toFixed(3),
      history: trend,
      lastUpdated: new Date().toISOString()
    }
  };
}

/**
 * Predict yield based on NDVI and historical data
 * @param {number} latitude - Farm latitude
 * @param {number} longitude - Farm longitude
 * @param {string} cropType - Crop type
 * @param {number} farmSize - Farm size in acres
 * @returns {Promise<Object>} Yield prediction
 */
async function predictYield(latitude, longitude, cropType, farmSize) {
  const ndviData = await getFarmNDVI(latitude, longitude);
  const ndvi = ndviData.data.ndvi;
  
  // Base yields (tonnes per acre) for different crops at optimal NDVI
  const baseYields = {
    maize: 2.5,
    wheat: 2.0,
    rice: 3.5,
    beans: 1.5,
    potatoes: 8.0,
    tea: 2.0,
    coffee: 1.2
  };
  
  const baseYield = baseYields[cropType.toLowerCase()] || 2.0;
  
  // NDVI impact on yield (0.4 to 1.1 multiplier)
  // NDVI < 0.3: 40-60% of optimal
  // NDVI 0.3-0.6: 60-100% of optimal
  // NDVI > 0.6: 100-110% of optimal
  let yieldMultiplier;
  if (ndvi < 0.3) {
    yieldMultiplier = 0.4 + (ndvi / 0.3) * 0.2; // 0.4 to 0.6
  } else if (ndvi < 0.6) {
    yieldMultiplier = 0.6 + ((ndvi - 0.3) / 0.3) * 0.4; // 0.6 to 1.0
  } else {
    yieldMultiplier = 1.0 + ((ndvi - 0.6) / 0.4) * 0.1; // 1.0 to 1.1
  }
  
  const predictedYieldPerAcre = baseYield * yieldMultiplier;
  const totalPredictedYield = predictedYieldPerAcre * farmSize;
  
  // Confidence level based on NDVI quality
  let confidence;
  if (ndvi > 0.5) confidence = 'high';
  else if (ndvi > 0.3) confidence = 'medium';
  else confidence = 'low';

  return {
    success: true,
    source: 'calculated',
    data: {
      location: { latitude, longitude },
      cropType: cropType,
      farmSize: farmSize,
      ndvi: ndvi,
      cropHealth: ndviData.data.interpretation.health,
      prediction: {
        yieldPerAcre: parseFloat(predictedYieldPerAcre.toFixed(2)),
        totalYield: parseFloat(totalPredictedYield.toFixed(2)),
        unit: 'tonnes',
        confidence: confidence,
        confidenceScore: Math.round(ndvi * 100)
      },
      factors: {
        baseYield: baseYield,
        ndviMultiplier: yieldMultiplier.toFixed(2),
        seasonalAdjustment: 1.0 // Could add seasonal factors
      },
      lastUpdated: new Date().toISOString()
    }
  };
}

/**
 * Compare farm health with regional average
 * @param {number} latitude - Farm latitude
 * @param {number} longitude - Farm longitude
 * @param {string} region - Region name
 * @returns {Promise<Object>} Comparison data
 */
async function compareWithRegion(latitude, longitude, region) {
  const farmNDVI = await getFarmNDVI(latitude, longitude);
  
  // Generate mock regional average (slightly lower than individual farm)
  const regionalAvg = generateMockNDVI(latitude, longitude) * 0.95;
  
  const difference = farmNDVI.data.ndvi - regionalAvg;
  const percentDifference = (difference / regionalAvg) * 100;
  
  let performance;
  if (percentDifference > 10) performance = 'above_average';
  else if (percentDifference < -10) performance = 'below_average';
  else performance = 'average';

  return {
    success: true,
    data: {
      farmNDVI: farmNDVI.data.ndvi,
      regionalAverage: parseFloat(regionalAvg.toFixed(3)),
      difference: parseFloat(difference.toFixed(3)),
      percentDifference: percentDifference.toFixed(2),
      performance: performance,
      region: region,
      interpretation: getPerformanceInterpretation(performance),
      lastUpdated: new Date().toISOString()
    }
  };
}

/**
 * Detect potential crop stress or issues
 * @param {number} latitude - Farm latitude
 * @param {number} longitude - Farm longitude
 * @returns {Promise<Object>} Stress detection results
 */
async function detectCropStress(latitude, longitude) {
  const currentNDVI = await getFarmNDVI(latitude, longitude);
  const trend = await getNDVITrend(latitude, longitude, 3);
  
  const ndvi = currentNDVI.data.ndvi;
  const trendDirection = trend.data.trend;
  const recentHistory = trend.data.history.slice(-3);
  
  const alerts = [];
  let riskLevel = 'low';
  
  // Check for low NDVI
  if (ndvi < 0.3) {
    alerts.push({
      type: 'low_vegetation',
      severity: 'high',
      message: 'Very low vegetation index - possible crop failure or pest damage'
    });
    riskLevel = 'high';
  } else if (ndvi < 0.5) {
    alerts.push({
      type: 'moderate_stress',
      severity: 'medium',
      message: 'Moderate vegetation stress - monitor closely'
    });
    riskLevel = 'medium';
  }
  
  // Check for declining trend
  if (trendDirection === 'declining') {
    alerts.push({
      type: 'declining_health',
      severity: 'medium',
      message: 'Vegetation health declining over past 3 months'
    });
    if (riskLevel === 'low') riskLevel = 'medium';
  }
  
  // Check for sudden drops
  if (recentHistory.length >= 2) {
    const lastMonth = recentHistory[recentHistory.length - 1].ndvi;
    const prevMonth = recentHistory[recentHistory.length - 2].ndvi;
    const drop = prevMonth - lastMonth;
    
    if (drop > 0.15) {
      alerts.push({
        type: 'sudden_decline',
        severity: 'high',
        message: 'Sudden vegetation decline detected - investigate immediately'
      });
      riskLevel = 'high';
    }
  }
  
  if (alerts.length === 0) {
    alerts.push({
      type: 'healthy',
      severity: 'info',
      message: 'No stress detected - crops appear healthy'
    });
  }

  return {
    success: true,
    data: {
      location: { latitude, longitude },
      currentNDVI: ndvi,
      riskLevel: riskLevel,
      alerts: alerts,
      recommendations: getStressRecommendations(riskLevel, alerts),
      lastUpdated: new Date().toISOString()
    }
  };
}

/**
 * Helper: Get performance interpretation
 */
function getPerformanceInterpretation(performance) {
  const interpretations = {
    above_average: 'Farm is performing better than regional average - good management practices',
    average: 'Farm performance is comparable to regional average',
    below_average: 'Farm is underperforming compared to regional average - consider improvements'
  };
  return interpretations[performance] || interpretations.average;
}

/**
 * Helper: Get stress recommendations
 */
function getStressRecommendations(riskLevel, alerts) {
  if (riskLevel === 'low') {
    return [
      'Continue current management practices',
      'Regular monitoring recommended',
      'Plan for next season'
    ];
  }
  
  if (riskLevel === 'medium') {
    return [
      'Investigate potential causes (water, pests, disease)',
      'Consider soil testing',
      'Consult agricultural extension officer',
      'Monitor weekly'
    ];
  }
  
  // High risk
  return [
    'URGENT: Investigate crop condition immediately',
    'Check for pest infestation or disease',
    'Assess irrigation and water availability',
    'Consider emergency intervention',
    'Document findings for insurance/credit purposes'
  ];
}

module.exports = {
  getFarmNDVI,
  getNDVITrend,
  predictYield,
  compareWithRegion,
  detectCropStress,
  interpretNDVI
};
