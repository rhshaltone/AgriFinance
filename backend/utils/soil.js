const axios = require('axios');

const SOILGRIDS_BASE_URL = process.env.SOILGRIDS_BASE_URL || 'https://rest.isric.org/soilgrids/v2.0';

/**
 * Get soil properties for a location
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} Soil properties data
 */
async function getSoilProperties(lat, lon) {
  try {
    const response = await axios.get(`${SOILGRIDS_BASE_URL}/properties/query`, {
      params: {
        lon,
        lat,
        property: 'all',
        depth: 'all',
        value: 'mean'
      }
    });
    
    return parseSoilData(response.data);
  } catch (error) {
    console.error('Error fetching soil data:', error.message);
    throw new Error('Failed to fetch soil properties');
  }
}

/**
 * Parse SoilGrids API response
 * @param {Object} data - Raw SoilGrids response
 * @returns {Object} Parsed soil data
 */
function parseSoilData(data) {
  const properties = {};
  
  data.properties.layers.forEach(layer => {
    const propertyName = layer.name;
    const depths = layer.depths.map(depth => ({
      range: depth.label,
      value: depth.values.mean,
      unit: layer.unit_measure.mapped_units
    }));
    
    properties[propertyName] = {
      name: layer.name,
      description: layer.description,
      unit: layer.unit_measure.mapped_units,
      depths
    };
  });
  
  return {
    location: {
      latitude: data.geometry.coordinates[1],
      longitude: data.geometry.coordinates[0]
    },
    properties,
    summary: generateSoilSummary(properties)
  };
}

/**
 * Generate a human-readable soil summary
 * @param {Object} properties - Soil properties
 * @returns {Object} Soil summary
 */
function generateSoilSummary(properties) {
  // Get top layer (0-5cm) values for key properties
  const summary = {};
  
  if (properties.phh2o) {
    const pH = properties.phh2o.depths[0].value / 10; // Convert to standard pH scale
    summary.pH = {
      value: pH,
      category: categorizepH(pH)
    };
  }
  
  if (properties.clay) {
    summary.clay = {
      value: properties.clay.depths[0].value,
      unit: properties.clay.unit
    };
  }
  
  if (properties.sand) {
    summary.sand = {
      value: properties.sand.depths[0].value,
      unit: properties.sand.unit
    };
  }
  
  if (properties.silt) {
    summary.silt = {
      value: properties.silt.depths[0].value,
      unit: properties.silt.unit
    };
  }
  
  if (properties.soc) {
    summary.organicCarbon = {
      value: properties.soc.depths[0].value,
      unit: properties.soc.unit
    };
  }
  
  // Determine soil texture
  if (summary.clay && summary.sand && summary.silt) {
    summary.texture = determineSoilTexture(
      summary.clay.value,
      summary.sand.value,
      summary.silt.value
    );
  }
  
  return summary;
}

/**
 * Categorize pH level
 * @param {number} pH - pH value
 * @returns {string} pH category
 */
function categorizepH(pH) {
  if (pH < 5.5) return 'Acidic';
  if (pH < 6.5) return 'Slightly Acidic';
  if (pH < 7.5) return 'Neutral';
  if (pH < 8.5) return 'Slightly Alkaline';
  return 'Alkaline';
}

/**
 * Determine soil texture based on sand, silt, and clay percentages
 * @param {number} clay - Clay percentage
 * @param {number} sand - Sand percentage
 * @param {number} silt - Silt percentage
 * @returns {string} Soil texture classification
 */
function determineSoilTexture(clay, sand, silt) {
  if (clay >= 40) return 'Clay';
  if (clay >= 27 && sand <= 45) return 'Clay Loam';
  if (clay >= 20 && clay < 35 && sand > 45) return 'Sandy Clay Loam';
  if (clay < 20 && sand > 52) return 'Sandy Loam';
  if (sand >= 70) return 'Sand';
  if (silt >= 80) return 'Silt';
  if (silt >= 50) return 'Silty Loam';
  return 'Loam';
}

/**
 * Get crop suitability based on soil properties
 * @param {Object} soilData - Parsed soil data
 * @param {string} cropType - Type of crop
 * @returns {Object} Suitability assessment
 */
function assessCropSuitability(soilData, cropType) {
  const summary = soilData.summary;
  const suitability = {
    crop: cropType,
    overall: 'Unknown',
    factors: []
  };
  
  // pH suitability
  if (summary.pH) {
    const pH = summary.pH.value;
    if (cropType === 'maize' && pH >= 5.5 && pH <= 7.5) {
      suitability.factors.push({ factor: 'pH', status: 'Optimal', value: pH });
    } else if (cropType === 'wheat' && pH >= 6.0 && pH <= 7.5) {
      suitability.factors.push({ factor: 'pH', status: 'Optimal', value: pH });
    } else {
      suitability.factors.push({ factor: 'pH', status: 'Suboptimal', value: pH });
    }
  }
  
  // Texture suitability
  if (summary.texture) {
    const goodTextures = ['Loam', 'Sandy Loam', 'Silty Loam', 'Clay Loam'];
    const status = goodTextures.includes(summary.texture) ? 'Good' : 'Fair';
    suitability.factors.push({ factor: 'Texture', status, value: summary.texture });
  }
  
  // Organic carbon
  if (summary.organicCarbon) {
    const oc = summary.organicCarbon.value;
    const status = oc > 10 ? 'Good' : oc > 5 ? 'Fair' : 'Low';
    suitability.factors.push({ factor: 'Organic Matter', status, value: oc });
  }
  
  // Calculate overall suitability
  const optimalCount = suitability.factors.filter(f => f.status === 'Optimal' || f.status === 'Good').length;
  const totalFactors = suitability.factors.length;
  
  if (optimalCount / totalFactors >= 0.7) {
    suitability.overall = 'Highly Suitable';
  } else if (optimalCount / totalFactors >= 0.5) {
    suitability.overall = 'Suitable';
  } else {
    suitability.overall = 'Marginally Suitable';
  }
  
  return suitability;
}

module.exports = {
  getSoilProperties,
  parseSoilData,
  assessCropSuitability,
  determineSoilTexture
};
