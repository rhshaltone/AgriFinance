const axios = require('axios');

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;
const OPENWEATHER_BASE_URL = process.env.OPENWEATHER_BASE_URL || 'https://api.openweathermap.org/data/2.5';

/**
 * Get current weather data for a location
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} Weather data
 */
async function getCurrentWeather(lat, lon) {
  try {
    const response = await axios.get(`${OPENWEATHER_BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        appid: OPENWEATHER_API_KEY,
        units: 'metric'
      }
    });
    
    return {
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      pressure: response.data.main.pressure,
      weather: response.data.weather[0].description,
      windSpeed: response.data.wind.speed,
      rainfall: response.data.rain?.['1h'] || 0,
      timestamp: new Date(response.data.dt * 1000)
    };
  } catch (error) {
    console.error('Error fetching current weather:', error.message);
    throw new Error('Failed to fetch weather data');
  }
}

/**
 * Get 5-day weather forecast
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Array>} Forecast data
 */
async function getWeatherForecast(lat, lon) {
  try {
    const response = await axios.get(`${OPENWEATHER_BASE_URL}/forecast`, {
      params: {
        lat,
        lon,
        appid: OPENWEATHER_API_KEY,
        units: 'metric'
      }
    });
    
    return response.data.list.map(item => ({
      timestamp: new Date(item.dt * 1000),
      temperature: item.main.temp,
      humidity: item.main.humidity,
      weather: item.weather[0].description,
      rainfall: item.rain?.['3h'] || 0,
      windSpeed: item.wind.speed
    }));
  } catch (error) {
    console.error('Error fetching weather forecast:', error.message);
    throw new Error('Failed to fetch weather forecast');
  }
}

/**
 * Get historical weather data (last 5 days)
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @param {number} days - Number of days to look back (max 5)
 * @returns {Promise<Array>} Historical weather data
 */
async function getHistoricalWeather(lat, lon, days = 5) {
  try {
    const promises = [];
    const now = Math.floor(Date.now() / 1000);
    
    for (let i = 1; i <= Math.min(days, 5); i++) {
      const timestamp = now - (i * 86400);
      promises.push(
        axios.get(`${OPENWEATHER_BASE_URL}/onecall/timemachine`, {
          params: {
            lat,
            lon,
            dt: timestamp,
            appid: OPENWEATHER_API_KEY,
            units: 'metric'
          }
        })
      );
    }
    
    const responses = await Promise.all(promises);
    return responses.map(response => ({
      timestamp: new Date(response.data.current.dt * 1000),
      temperature: response.data.current.temp,
      humidity: response.data.current.humidity,
      rainfall: response.data.current.rain?.['1h'] || 0,
      weather: response.data.current.weather[0].description
    }));
  } catch (error) {
    console.error('Error fetching historical weather:', error.message);
    throw new Error('Failed to fetch historical weather data');
  }
}

/**
 * Calculate rainfall totals over a period
 * @param {Array} weatherData - Array of weather data objects
 * @returns {Object} Rainfall statistics
 */
function calculateRainfallStats(weatherData) {
  const rainfalls = weatherData.map(d => d.rainfall || 0);
  const total = rainfalls.reduce((sum, val) => sum + val, 0);
  const average = total / rainfalls.length;
  const max = Math.max(...rainfalls);
  
  return {
    total,
    average,
    max,
    days: rainfalls.length
  };
}

module.exports = {
  getCurrentWeather,
  getWeatherForecast,
  getHistoricalWeather,
  calculateRainfallStats
};
