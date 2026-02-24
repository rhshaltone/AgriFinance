// Data Routes - Weather, Soil, Satellite
import express from 'express';
import WeatherData from '../models/WeatherData.js';

const router = express.Router();

router.get('/weather/:county', async (req, res) => {
  try {
    const weatherData = await WeatherData.findOne({ county: req.params.county }).sort({ date: -1 });
    res.json(weatherData || { message: 'No weather data available', county: req.params.county });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/weather', async (req, res) => {
  try {
    const weather = new WeatherData(req.body);
    await weather.save();
    res.status(201).json(weather);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
