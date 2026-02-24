// WeatherData Model
// Purpose: Store weather data snapshots for regions/farms

import mongoose from 'mongoose';

const weatherDataSchema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  county: String,
  ward: String,
  coordinates: {
    latitude: Number,
    longitude: Number
  },
  source: { type: String, enum: ['openweather', 'kmd', 'other'] },
  
  // Metrics
  date: { type: Date, index: true },
  temperature: Number,
  rainfall: Number, // mm
  humidity: Number, // %
  windSpeed: Number, // m/s
  
  forecast: [{
    date: Date,
    temperature: Number,
    rainfall: Number,
    humidity: Number
  }]
}, { timestamps: true });

weatherDataSchema.index({ county: 1, ward: 1, date: -1 });

const WeatherData = mongoose.model('WeatherData', weatherDataSchema);
export default WeatherData;
