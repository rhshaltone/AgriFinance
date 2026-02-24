import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, Cloud, Droplets, TrendingUp, DollarSign, MapPin, AlertCircle, CheckCircle, LogOut } from 'lucide-react';

function FarmerDashboard() {
  const navigate = useNavigate();

  const farmData = {
    name: 'John Kamau',
    location: 'Nakuru County',
    farmSize: '5 acres',
    cropType: 'Maize',
    plantingDate: '2024-03-15',
    expectedHarvest: '2024-08-15',
    loanStatus: 'Approved',
    loanAmount: 'KES 150,000',
    creditScore: 750
  };

  const weatherData = {
    temperature: '24°C',
    rainfall: '15mm expected',
    humidity: '65%'
  };

  const yieldForecast = {
    expected: '4.5 tons',
    confidence: '85%',
    status: 'Good'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-primary-500 p-2 rounded-lg">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AgriFinance</h1>
              </div>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Cover Section */}
      <div 
        className="relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(6, 78, 59, 0.9), rgba(22, 101, 52, 0.85), rgba(6, 95, 70, 0.9)), url('https://images.unsplash.com/photo-1500937386664-56f4b3aee230?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="text-white space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Verified Farmer</span>
              </div>
              
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-3 leading-tight">
                  Welcome Back,<br />
                  {farmData.name}
                </h2>
                <p className="text-green-100 text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  {farmData.location}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <div className="text-3xl font-bold mb-1">{farmData.farmSize}</div>
                  <div className="text-green-100 text-sm">Farm Size</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <div className="text-3xl font-bold mb-1">{farmData.creditScore}</div>
                  <div className="text-green-100 text-sm">Credit Score</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                  <div className="text-3xl font-bold mb-1">{yieldForecast.expected}</div>
                  <div className="text-green-100 text-sm">Forecast</div>
                </div>
              </div>
            </div>

            {/* Right Illustration */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative w-full max-w-md">
                {/* Farmer Illustration using SVG shapes */}
                <div className="relative">
                  {/* Sun */}
                  <div className="absolute -top-8 right-12 w-16 h-16 bg-yellow-300 rounded-full opacity-90 animate-pulse"></div>
                  
                  {/* Mountains/Hills */}
                  <div className="relative h-64">
                    <div className="absolute bottom-0 left-0 w-full h-48 bg-green-400/30 rounded-t-full"></div>
                    <div className="absolute bottom-0 left-12 w-3/4 h-40 bg-green-500/40 rounded-t-full"></div>
                    
                    {/* Trees */}
                    <div className="absolute bottom-16 left-20">
                      <div className="w-3 h-16 bg-amber-700 mx-auto"></div>
                      <div className="w-16 h-16 bg-green-700 rounded-full -mt-12"></div>
                    </div>
                    <div className="absolute bottom-16 right-32">
                      <div className="w-3 h-12 bg-amber-700 mx-auto"></div>
                      <div className="w-12 h-12 bg-green-700 rounded-full -mt-8"></div>
                    </div>
                    
                    {/* Crops/Plants */}
                    <div className="absolute bottom-0 left-1/4 flex gap-2">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-2 h-12 bg-green-600 rounded-t-full" style={{ animationDelay: `${i * 0.1}s` }}></div>
                      ))}
                    </div>
                    <div className="absolute bottom-0 right-1/4 flex gap-2">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="w-2 h-10 bg-green-600 rounded-t-full" style={{ animationDelay: `${i * 0.15}s` }}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Farm Size */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm font-medium">Farm Size</h3>
              <MapPin className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{farmData.farmSize}</p>
            <p className="text-sm text-gray-500 mt-1">Verified by agent</p>
          </div>

          {/* Credit Score */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm font-medium">Credit Score</h3>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{farmData.creditScore}</p>
            <p className="text-sm text-green-600 mt-1">Excellent rating</p>
          </div>

          {/* Loan Status */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm font-medium">Loan Status</h3>
              <DollarSign className="w-5 h-5 text-emerald-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{farmData.loanAmount}</p>
            <div className="flex items-center gap-1 mt-1">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <p className="text-sm text-green-600">{farmData.loanStatus}</p>
            </div>
          </div>

          {/* Yield Forecast */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm font-medium">Yield Forecast</h3>
              <Sprout className="w-5 h-5 text-amber-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{yieldForecast.expected}</p>
            <p className="text-sm text-gray-500 mt-1">{yieldForecast.confidence} confidence</p>
          </div>
        </div>

        {/* Farm Details & Weather */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Farm Details */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Farm Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Crop Type</span>
                <span className="font-semibold text-gray-900">{farmData.cropType}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Planting Date</span>
                <span className="font-semibold text-gray-900">{farmData.plantingDate}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Expected Harvest</span>
                <span className="font-semibold text-gray-900">{farmData.expectedHarvest}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Farm Location</span>
                <span className="font-semibold text-gray-900">{farmData.location}</span>
              </div>
            </div>
          </div>

          {/* Weather Insights */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Weather Insights</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                <Cloud className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Temperature</p>
                  <p className="text-sm text-gray-600">{weatherData.temperature}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 bg-cyan-50 rounded-lg">
                <Droplets className="w-8 h-8 text-cyan-600" />
                <div>
                  <p className="font-semibold text-gray-900">Rainfall</p>
                  <p className="text-sm text-gray-600">{weatherData.rainfall}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 bg-teal-50 rounded-lg">
                <Droplets className="w-8 h-8 text-teal-600" />
                <div>
                  <p className="font-semibold text-gray-900">Humidity</p>
                  <p className="text-sm text-gray-600">{weatherData.humidity}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts & Recommendations */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-green-600" />
            Recommendations
          </h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <span className="text-gray-700">Apply fertilizer this week for optimal growth</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <span className="text-gray-700">Rainfall expected - ensure drainage is clear</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <span className="text-gray-700">Your loan repayment is on track - next payment due in 15 days</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default FarmerDashboard;
