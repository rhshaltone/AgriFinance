const axios = require('axios');

const NASA_POWER_BASE_URL = process.env.NASA_POWER_BASE_URL || 'https://power.larc.nasa.gov/api';

/**
 * Get agricultural weather data from NASA POWER
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {string} startDate - Start date (YYYYMMDD)
 * @param {string} endDate - End date (YYYYMMDD)
 * @returns {Promise<Object>} Agricultural weather data
 */
async function getAgriculturalData(lat, lon, startDate, endDate) {
  try {
    const parameters = [
      'PRECTOTCORR', // Precipitation
      'T2M',         // Temperature at 2 meters
      'T2M_MAX',     // Maximum temperature
      'T2M_MIN',     // Minimum temperature
      'RH2M',        // Relative humidity
      'WS2M',        // Wind speed at 2 meters
      'ALLSKY_SFC_SW_DWN' // Solar radiation
    ].join(',');
    
    const response = await axios.get(`${NASA_POWER_BASE_URL}/temporal/daily/point`, {
      params: {
        parameters,
        community: 'AG',
        longitude: lon,
        latitude: lat,
        start: startDate,
        end: endDate,
        format: 'JSON'
      }
    });
    
    return parseNASAResponse(response.data);
  } catch (error) {
    console.error('Error fetching NASA POWER data:', error.message);
    throw new Error('Failed to fetch agricultural weather data');
  }
}

/**
 * Parse NASA POWER API response into usable format
 * @param {Object} data - Raw NASA POWER response
 * @returns {Object} Parsed agricultural data
 */
function parseNASAResponse(data) {
  const properties = data.properties.parameter;
  const dates = Object.keys(properties.PRECTOTCORR || {});
  
  const timeSeries = dates.map(date => ({
    date,
    precipitation: properties.PRECTOTCORR?.[date] || 0,
    temperature: properties.T2M?.[date] || 0,
    temperatureMax: properties.T2M_MAX?.[date] || 0,
    temperatureMin: properties.T2M_MIN?.[date] || 0,
    humidity: properties.RH2M?.[date] || 0,
    windSpeed: properties.WS2M?.[date] || 0,
    solarRadiation: properties.ALLSKY_SFC_SW_DWN?.[date] || 0
  }));
  
  return {
    location: {
      latitude: data.geometry.coordinates[1],
      longitude: data.geometry.coordinates[0]
    },
    timeSeries,
    statistics: calculateStatistics(timeSeries)
  };
}

/**
 * Calculate statistics from time series data
 * @param {Array} timeSeries - Array of daily weather data
 * @returns {Object} Statistical summary
 */
function calculateStatistics(timeSeries) {
  const stats = {
    precipitation: calculateStats(timeSeries.map(d => d.precipitation)),
    temperature: calculateStats(timeSeries.map(d => d.temperature)),
    humidity: calculateStats(timeSeries.map(d => d.humidity)),
    solarRadiation: calculateStats(timeSeries.map(d => d.solarRadiation))
  };
  
  return stats;
}

/**
 * Calculate basic statistics for an array of numbers
 * @param {Array<number>} values - Array of numeric values
 * @returns {Object} Statistics (sum, mean, min, max)
 */
function calculateStats(values) {
  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / values.length;
  const min = Math.min(...values);
  const max = Math.max(...values);
  
  return { sum, mean, min, max };
}

/**
 * Get evapotranspiration data
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {string} startDate - Start date (YYYYMMDD)
 * @param {string} endDate - End date (YYYYMMDD)
 * @returns {Promise<Object>} Evapotranspiration data
 */
async function getEvapotranspirationData(lat, lon, startDate, endDate) {
  try {
    const response = await axios.get(`${NASA_POWER_BASE_URL}/temporal/daily/point`, {
      params: {
        parameters: 'EVPTRNS',
        community: 'AG',
        longitude: lon,
        latitude: lat,
        start: startDate,
        end: endDate,
        format: 'JSON'
      }
    });
    
    return parseNASAResponse(response.data);
  } catch (error) {
    console.error('Error fetching evapotranspiration data:', error.message);
    throw new Error('Failed to fetch evapotranspiration data');
  }
}

module.exports = {
  getAgriculturalData,
  getEvapotranspirationData,
  parseNASAResponse,
  calculateStatistics
};
