import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sprout, Cloud, Droplets, TrendingUp, DollarSign, MapPin, 
  AlertCircle, CheckCircle, LogOut, Plus, Package, Calendar,
  FileText, Satellite, Wind, Thermometer, Building2, Users,
  BarChart3, Settings, Database, Shield
} from 'lucide-react';

function UnifiedDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showProduceForm, setShowProduceForm] = useState(false);
  
  const [userRole] = useState(() => {
    return sessionStorage.getItem('userRole') || 'farmer';
  });

  // Sample data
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
    humidity: '65%',
    windSpeed: '12 km/h'
  };

  const yieldForecast = {
    expected: '4.5 tons',
    confidence: '85%',
    status: 'Good'
  };

  const produceRecords = [
    { id: 1, date: '2024-01-15', crop: 'Maize', quantity: '500 kg', quality: 'Grade A', price: 45000, buyer: 'Nakuru Traders' },
    { id: 2, date: '2024-02-20', crop: 'Beans', quantity: '200 kg', quality: 'Grade B', price: 18000, buyer: 'Local Market' },
  ];

  const farmersList = [
    { id: 1, name: 'John Kamau', location: 'Nakuru', creditScore: 750, loanAmount: 150000, status: 'Approved', verified: true },
    { id: 2, name: 'Mary Wanjiku', location: 'Kiambu', creditScore: 680, loanAmount: 200000, status: 'Pending', verified: true },
    { id: 3, name: 'Peter Omondi', location: 'Kisumu', creditScore: 720, loanAmount: 120000, status: 'Approved', verified: true },
  ];

  // Produce Form Component
  const ProduceForm = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Record Produce</h3>
          <button onClick={() => setShowProduceForm(false)} className="text-gray-500 hover:text-gray-700 text-2xl">
            ✕
          </button>
        </div>

        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Harvest Date</label>
              <input type="date" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Crop Type</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
                <option>Maize</option>
                <option>Beans</option>
                <option>Wheat</option>
                <option>Potatoes</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
              <input type="number" placeholder="e.g. 500" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Unit</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
                <option>Kilograms (kg)</option>
                <option>Tons</option>
                <option>Bags (90kg)</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-lg transition">
              Save Produce Record
            </button>
            <button type="button" onClick={() => setShowProduceForm(false)} className="px-6 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg transition">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="h-screen flex overflow-hidden bg-gray-50">
      {/* Left Sidebar Navigation */}
      <aside className="w-64 bg-white shadow-lg flex-shrink-0 overflow-y-auto">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="bg-primary-500 p-2 rounded-lg">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">AgriFinance</h1>
              <p className="text-xs text-gray-600">Dashboard</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4">
          {(() => {
            const farmerTabs = [
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'farm', label: 'Farm Data', icon: Sprout },
              { id: 'produce', label: 'Produce Records', icon: Package },
              { id: 'weather', label: 'Weather & Soil', icon: Cloud },
              { id: 'finance', label: 'Finance & Loans', icon: DollarSign },
            ];

            const saccoTabs = [
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'farmers', label: 'Farmers', icon: Users },
              { id: 'finance', label: 'Loan Management', icon: DollarSign },
            ];

            const adminTabs = [
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'monitoring', label: 'Monitoring', icon: Database },
              { id: 'farmers', label: 'All Farmers', icon: Users },
              { id: 'farm', label: 'Farm Data', icon: Sprout },
            ];

            let tabs = farmerTabs;
            if (userRole === 'sacco') tabs = saccoTabs;
            if (userRole === 'admin') tabs = adminTabs;

            return tabs;
          })().map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition mb-2 ${
                activeTab === tab.id
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* User Info at Bottom */}
        <div className="p-4 border-t border-gray-200 mt-auto">
          <div className="mb-3 px-4 py-2 bg-gray-100 rounded-lg">
            <p className="text-xs text-gray-600">Logged in as</p>
            <p className="text-sm font-bold text-primary-600">
              {userRole === 'farmer' && '👨‍🌾 Farmer'}
              {userRole === 'sacco' && '🏦 SACCO'}
              {userRole === 'admin' && '🛡️ Admin'}
            </p>
          </div>
          <button
            onClick={() => {
              sessionStorage.clear();
              navigate('/login');
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition border border-red-200"
          >
            <LogOut className="w-4 h-4" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h2>
            <p className="text-sm text-gray-600">Welcome back, {farmData.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-gray-600">Credit Score</p>
              <p className="text-lg font-bold text-green-600">{farmData.creditScore}</p>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="p-6">
            
            {/* Overview Page */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Hero Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-gray-600 text-sm font-medium">Farm Size</h3>
                      <MapPin className="w-5 h-5 text-blue-500" />
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{farmData.farmSize}</p>
                    <p className="text-sm text-gray-500 mt-1">Verified by agent</p>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-gray-600 text-sm font-medium">Credit Score</h3>
                      <TrendingUp className="w-5 h-5 text-green-500" />
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{farmData.creditScore}</p>
                    <p className="text-sm text-green-600 mt-1">Excellent rating</p>
                  </div>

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

                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-gray-600 text-sm font-medium">Yield Forecast</h3>
                      <Sprout className="w-5 h-5 text-amber-500" />
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{yieldForecast.expected}</p>
                    <p className="text-sm text-gray-500 mt-1">{yieldForecast.confidence} confidence</p>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-gradient-to-r from-primary-600 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
                  <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button onClick={() => setShowProduceForm(true)} className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-4 text-center transition">
                      <Plus className="w-8 h-8 mx-auto mb-2" />
                      <span className="text-sm font-medium">Record Produce</span>
                    </button>
                    <button onClick={() => setActiveTab('weather')} className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-4 text-center transition">
                      <Cloud className="w-8 h-8 mx-auto mb-2" />
                      <span className="text-sm font-medium">Check Weather</span>
                    </button>
                    <button onClick={() => setActiveTab('finance')} className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-4 text-center transition">
                      <DollarSign className="w-8 h-8 mx-auto mb-2" />
                      <span className="text-sm font-medium">Apply for Loan</span>
                    </button>
                    <button onClick={() => setActiveTab('farm')} className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-4 text-center transition">
                      <FileText className="w-8 h-8 mx-auto mb-2" />
                      <span className="text-sm font-medium">View Reports</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Farm Data Page */}
            {activeTab === 'farm' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Farm Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-gray-600">Farmer Name</label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">{farmData.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Location</label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">{farmData.location}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Crop Type</label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">{farmData.cropType}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Planting Date</label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">{farmData.plantingDate}</p>
                    </div>
                  </div>
                </div>

                {/* Satellite Data */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Satellite className="w-6 h-6 text-blue-600" />
                    <h2 className="text-xl font-bold text-gray-900">Satellite Monitoring</h2>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6">
                    <p className="text-sm text-gray-600 mb-2">NDVI (Vegetation Health)</p>
                    <div className="flex items-center gap-4">
                      <div className="flex-1 bg-gray-200 rounded-full h-4">
                        <div className="bg-green-500 h-4 rounded-full" style={{ width: '78%' }}></div>
                      </div>
                      <span className="text-2xl font-bold text-green-600">78%</span>
                    </div>
                    <p className="text-sm text-green-700 mt-2">✓ Crop health is good</p>
                  </div>
                </div>
              </div>
            )}

            {/* Produce Records Page */}
            {activeTab === 'produce' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Produce Records</h2>
                  <button 
                    onClick={() => setShowProduceForm(true)}
                    className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition"
                  >
                    <Plus className="w-5 h-5" />
                    Record New Produce
                  </button>
                </div>

                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Crop</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quality</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price (KES)</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Buyer</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {produceRecords.map(record => (
                        <tr key={record.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-900">{record.date}</td>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{record.crop}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{record.quantity}</td>
                          <td className="px-6 py-4">
                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                              {record.quality}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-gray-900">{record.price.toLocaleString()}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{record.buyer}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Weather Page */}
            {activeTab === 'weather' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-3">
                      <Thermometer className="w-8 h-8 text-red-500" />
                      <div>
                        <p className="text-sm text-gray-600">Temperature</p>
                        <p className="text-2xl font-bold text-gray-900">{weatherData.temperature}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-3">
                      <Droplets className="w-8 h-8 text-blue-500" />
                      <div>
                        <p className="text-sm text-gray-600">Rainfall</p>
                        <p className="text-2xl font-bold text-gray-900">{weatherData.rainfall}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-3">
                      <Droplets className="w-8 h-8 text-cyan-500" />
                      <div>
                        <p className="text-sm text-gray-600">Humidity</p>
                        <p className="text-2xl font-bold text-gray-900">{weatherData.humidity}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-3">
                      <Wind className="w-8 h-8 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Wind Speed</p>
                        <p className="text-2xl font-bold text-gray-900">{weatherData.windSpeed}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Soil Health */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Soil Analysis</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-amber-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">pH Level</p>
                      <p className="text-3xl font-bold text-amber-900">6.5</p>
                      <p className="text-xs text-amber-700 mt-1">Optimal for maize</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Nitrogen</p>
                      <p className="text-3xl font-bold text-green-900">Good</p>
                      <p className="text-xs text-green-700 mt-1">Sufficient levels</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Moisture</p>
                      <p className="text-3xl font-bold text-blue-900">65%</p>
                      <p className="text-xs text-blue-700 mt-1">Well hydrated</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Finance Page */}
            {activeTab === 'finance' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Loan Summary</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-green-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Approved Amount</p>
                      <p className="text-3xl font-bold text-green-900">{farmData.loanAmount}</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Repaid</p>
                      <p className="text-3xl font-bold text-blue-900">KES 50,000</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Remaining</p>
                      <p className="text-3xl font-bold text-amber-900">KES 100,000</p>
                    </div>
                  </div>

                  <div className="mt-6 bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-2">Repayment Progress</p>
                    <div className="flex items-center gap-4">
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div className="bg-green-500 h-3 rounded-full" style={{ width: '33%' }}></div>
                      </div>
                      <span className="text-lg font-bold text-gray-900">33%</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">Next payment due in 15 days</p>
                  </div>
                </div>

                {/* Apply for New Loan */}
                <div className="bg-gradient-to-r from-primary-600 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Ready for More Growth?</h3>
                  <p className="text-green-100 mb-4">Your credit score qualifies you for up to KES 300,000</p>
                  <button className="bg-white text-primary-600 hover:bg-green-50 font-semibold px-6 py-3 rounded-lg transition">
                    Apply for New Loan
                  </button>
                </div>
              </div>
            )}

            {/* SACCO/Admin Farmers List */}
            {activeTab === 'farmers' && (userRole === 'sacco' || userRole === 'admin') && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">Verified Farmers</h2>
                
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Farmer Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Credit Score</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Loan Amount</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {farmersList.map(farmer => (
                        <tr key={farmer.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{farmer.name}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{farmer.location}</td>
                          <td className="px-6 py-4 text-sm font-semibold text-green-600">{farmer.creditScore}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">KES {farmer.loanAmount.toLocaleString()}</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              farmer.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {farmer.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <button className="text-blue-600 hover:text-blue-800 font-medium">View Details</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Produce Form Modal */}
      {showProduceForm && <ProduceForm />}
    </div>
  );
}

export default UnifiedDashboard;
