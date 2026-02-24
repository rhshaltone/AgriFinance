import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sprout, Cloud, Droplets, TrendingUp, DollarSign, MapPin, 
  AlertCircle, CheckCircle, LogOut, Navigation, Calendar,
  ArrowLeft, Activity, Sun, Wind, Eye, Bell
} from 'lucide-react';

function EnhancedFarmerDashboard() {
  const navigate = useNavigate();
  const [gpsLocation, setGpsLocation] = useState(null);
  const [loadingGPS, setLoadingGPS] = useState(false);

  const farmData = {
    name: 'John Kamau',
    location: 'Nakuru County',
    farmSize: '5 acres',
    cropType: 'Maize',
    plantingDate: '2024-03-15',
    expectedHarvest: '2024-08-15',
    loanStatus: 'Approved',
    loanAmount: 'KES 150,000',
    creditScore: 750,
    gpsCoordinates: { lat: -0.3031, lng: 36.0800 } // Nakuru coordinates
  };

  const weatherData = {
    temperature: '24°C',
    rainfall: '15mm expected',
    humidity: '65%',
    wind: '12 km/h',
    condition: 'Partly Cloudy'
  };

  const yieldForecast = {
    expected: '4.5 tons',
    confidence: '85%',
    status: 'Good'
  };

  const recommendations = [
    { type: 'action', message: 'Apply fertilizer this week for optimal growth', icon: Sprout, color: 'text-green-600 bg-green-50' },
    { type: 'weather', message: 'Rainfall expected - ensure drainage is clear', icon: Droplets, color: 'text-blue-600 bg-blue-50' },
    { type: 'loan', message: 'Your loan repayment is on track - next payment due in 15 days', icon: DollarSign, color: 'text-emerald-600 bg-emerald-50' }
  ];

  // Get live GPS location
  const getLiveLocation = () => {
    setLoadingGPS(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGpsLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy
          });
          setLoadingGPS(false);
        },
        (error) => {
          console.error('GPS Error:', error);
          setLoadingGPS(false);
          alert('Unable to get location. Please enable GPS.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
      setLoadingGPS(false);
    }
  };

  return (
    <div 
      className="min-h-screen"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(0, 100, 0, 0.45), rgba(0, 168, 107, 0.45)), url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/')}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="bg-primary-500 p-2 rounded-lg">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Farmer Dashboard</h1>
                <p className="text-sm text-gray-600">Track your farm's progress</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/farmer-notifications')}
                className="relative p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
              >
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  2
                </span>
              </button>
              <button
                onClick={() => navigate('/login')}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-100 px-3 py-1 rounded-full mb-4">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-green-700">Verified Farmer</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">
                Welcome Back, {farmData.name}
              </h2>
              <p className="text-lg text-gray-600 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-green-600" />
                {farmData.location}
              </p>
            </div>
            
            {/* Live GPS Tracking */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
              <div className="flex items-center gap-3 mb-3">
                <Navigation className="w-6 h-6 text-green-600" />
                <h3 className="font-bold text-gray-900">Live GPS Location</h3>
              </div>
              {gpsLocation ? (
                <div className="space-y-1 text-sm">
                  <p className="text-gray-700"><strong>Lat:</strong> {gpsLocation.lat.toFixed(6)}</p>
                  <p className="text-gray-700"><strong>Lng:</strong> {gpsLocation.lng.toFixed(6)}</p>
                  <p className="text-gray-500">Accuracy: ±{gpsLocation.accuracy.toFixed(0)}m</p>
                </div>
              ) : (
                <div className="text-sm text-gray-600 mb-3">
                  <p>Farm: {farmData.gpsCoordinates.lat}, {farmData.gpsCoordinates.lng}</p>
                </div>
              )}
              <button
                onClick={getLiveLocation}
                disabled={loadingGPS}
                className="w-full mt-2 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-semibold transition flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                {loadingGPS ? 'Getting Location...' : 'Track Live Location'}
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
              <div className="text-blue-600 font-semibold text-sm mb-1">Farm Size</div>
              <div className="text-3xl font-bold text-gray-900">{farmData.farmSize}</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
              <div className="text-green-600 font-semibold text-sm mb-1">Credit Score</div>
              <div className="text-3xl font-bold text-gray-900">{farmData.creditScore}</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
              <div className="text-purple-600 font-semibold text-sm mb-1">Forecast</div>
              <div className="text-3xl font-bold text-gray-900">{yieldForecast.expected}</div>
            </div>
          </div>
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Farm Size Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-600 text-sm font-semibold">Farm Size</h3>
              <MapPin className="w-6 h-6 text-blue-500" />
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-2">{farmData.farmSize}</p>
            <p className="text-sm text-green-600 flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              Verified by agent
            </p>
          </div>

          {/* Credit Score Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-600 text-sm font-semibold">Credit Score</h3>
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-2">{farmData.creditScore}</p>
            <p className="text-sm text-green-600 font-semibold">Excellent rating</p>
          </div>

          {/* Loan Status Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-600 text-sm font-semibold">Loan Status</h3>
              <DollarSign className="w-6 h-6 text-emerald-500" />
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-2">{farmData.loanAmount}</p>
            <p className="text-sm text-emerald-600 flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              {farmData.loanStatus}
            </p>
          </div>

          {/* Yield Forecast Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-600 text-sm font-semibold">Yield Forecast</h3>
              <Sprout className="w-6 h-6 text-amber-500" />
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-2">{yieldForecast.expected}</p>
            <p className="text-sm text-gray-600">{yieldForecast.confidence} confidence</p>
          </div>
        </div>

        {/* Farm Details & Weather */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Farm Details */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Sprout className="w-6 h-6 text-green-600" />
              Farm Details
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600 font-medium">Crop Type</span>
                <span className="font-bold text-gray-900">{farmData.cropType}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600 font-medium">Planting Date</span>
                <span className="font-bold text-gray-900">{farmData.plantingDate}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600 font-medium">Expected Harvest</span>
                <span className="font-bold text-gray-900">{farmData.expectedHarvest}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600 font-medium">Farm Location</span>
                <span className="font-bold text-gray-900">{farmData.location}</span>
              </div>
            </div>
          </div>

          {/* Weather Insights */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Cloud className="w-6 h-6 text-blue-600" />
              Weather Insights
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg p-4">
                <Sun className="w-8 h-8 text-orange-500 mb-2" />
                <div className="text-sm text-gray-600 mb-1">Temperature</div>
                <div className="text-2xl font-bold text-gray-900">{weatherData.temperature}</div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4">
                <Droplets className="w-8 h-8 text-blue-500 mb-2" />
                <div className="text-sm text-gray-600 mb-1">Rainfall</div>
                <div className="text-2xl font-bold text-gray-900">{weatherData.rainfall}</div>
              </div>
              <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-lg p-4">
                <Activity className="w-8 h-8 text-teal-500 mb-2" />
                <div className="text-sm text-gray-600 mb-1">Humidity</div>
                <div className="text-2xl font-bold text-gray-900">{weatherData.humidity}</div>
              </div>
              <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-lg p-4">
                <Wind className="w-8 h-8 text-gray-500 mb-2" />
                <div className="text-sm text-gray-600 mb-1">Wind</div>
                <div className="text-2xl font-bold text-gray-900">{weatherData.wind}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-indigo-600" />
            Recommendations
          </h2>
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <div key={index} className={`flex items-start gap-4 p-4 rounded-lg ${rec.color}`}>
                <rec.icon className="w-6 h-6 flex-shrink-0 mt-0.5" />
                <p className="text-gray-900 font-medium">{rec.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnhancedFarmerDashboard;
