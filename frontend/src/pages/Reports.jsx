import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, FileText, Download, LogOut, TrendingUp, Users, 
  DollarSign, Activity, Calendar, Filter, ArrowLeft
} from 'lucide-react';

function Reports() {
  const navigate = useNavigate();
  const [selectedReport, setSelectedReport] = useState('overview');
  const [dateRange, setDateRange] = useState('30');

  const reportTypes = [
    { id: 'overview', name: 'Platform Overview', icon: Activity },
    { id: 'farmers', name: 'Farmer Analytics', icon: Users },
    { id: 'loans', name: 'Loan Performance', icon: DollarSign },
    { id: 'trends', name: 'Market Trends', icon: TrendingUp },
  ];

  const overviewStats = [
    { label: 'Total Farmers', value: '2,547', change: '+12.5%', positive: true },
    { label: 'Active Loans', value: '₭ 45.2M', change: '+8.3%', positive: true },
    { label: 'Repayment Rate', value: '94.8%', change: '+2.1%', positive: true },
    { label: 'Avg Loan Size', value: '₭ 125K', change: '-3.2%', positive: false },
  ];

  const farmersByCounty = [
    { county: 'Nakuru', farmers: 487, loans: 12500000 },
    { county: 'Kiambu', farmers: 412, loans: 10800000 },
    { county: 'Meru', farmers: 356, loans: 9200000 },
    { county: 'Nyeri', farmers: 298, loans: 7900000 },
    { county: 'Uasin Gishu', farmers: 245, loans: 6500000 },
  ];

  const loanPerformance = [
    { status: 'Fully Paid', count: 1247, percentage: 49 },
    { status: 'On Track', count: 892, percentage: 35 },
    { status: 'Late Payment', count: 287, percentage: 11 },
    { status: 'Default', count: 121, percentage: 5 },
  ];

  return (
    <div 
      className="min-h-screen"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(6, 78, 59, 0.95), rgba(22, 101, 52, 0.92)), url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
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
              <div className="bg-indigo-600 p-2 rounded-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
                <p className="text-sm text-gray-600">Comprehensive platform insights</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="365">Last year</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                <Download className="w-5 h-5" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {overviewStats.map((stat, index) => (
            <div key={index} className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
              <div className="text-gray-600 text-sm font-medium mb-2">{stat.label}</div>
              <div className="flex items-end justify-between">
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className={`text-sm font-semibold ${
                  stat.positive ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Report Type Tabs */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-4 mb-8">
          <div className="flex gap-2 overflow-x-auto">
            {reportTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedReport(type.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition whitespace-nowrap ${
                  selectedReport === type.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <type.icon className="w-5 h-5" />
                {type.name}
              </button>
            ))}
          </div>
        </div>

        {/* Report Content - Changes based on selected tab */}
        <div className="space-y-6">
          {selectedReport === 'overview' && (
            <>
              {/* Farmers by County */}
              <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Users className="w-6 h-6 text-indigo-600" />
                  Top Counties by Farmers
                </h2>
                <div className="space-y-4">
                  {farmersByCounty.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-32 font-semibold text-gray-900">{item.county}</div>
                      <div className="flex-1">
                        <div className="bg-gray-200 rounded-full h-8 relative overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-indigo-600 to-indigo-400 h-full flex items-center px-4 text-white font-semibold text-sm"
                            style={{ width: `${(item.farmers / 500) * 100}%` }}
                          >
                            {item.farmers} farmers
                          </div>
                        </div>
                      </div>
                      <div className="w-32 text-right text-gray-600">
                        ₭ {(item.loans / 1000000).toFixed(1)}M
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Activity className="w-6 h-6 text-indigo-600" />
                  Recent Activity
                </h2>
                <div className="space-y-3">
                  {[
                    { action: 'New farmer registered', location: 'Nakuru', time: '2 hours ago' },
                    { action: 'Loan approved', location: 'Kiambu', time: '4 hours ago' },
                    { action: 'Payment received', location: 'Meru', time: '6 hours ago' },
                    { action: 'Verification completed', location: 'Nyeri', time: '8 hours ago' },
                    { action: 'Loan disbursed', location: 'Uasin Gishu', time: '10 hours ago' },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                      <div>
                        <div className="font-semibold text-gray-900">{activity.action}</div>
                        <div className="text-sm text-gray-600">{activity.location}</div>
                      </div>
                      <div className="text-sm text-gray-500">{activity.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {selectedReport === 'farmers' && (
            <>
              {/* Farmer Analytics */}
              <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Users className="w-6 h-6 text-indigo-600" />
                  Farmer Distribution & Analytics
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6">
                    <div className="text-green-600 font-semibold mb-2">Small Scale</div>
                    <div className="text-3xl font-bold text-gray-900">1,487</div>
                    <div className="text-sm text-gray-600 mt-1">0-5 acres</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6">
                    <div className="text-blue-600 font-semibold mb-2">Medium Scale</div>
                    <div className="text-3xl font-bold text-gray-900">856</div>
                    <div className="text-sm text-gray-600 mt-1">5-20 acres</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6">
                    <div className="text-purple-600 font-semibold mb-2">Large Scale</div>
                    <div className="text-3xl font-bold text-gray-900">204</div>
                    <div className="text-sm text-gray-600 mt-1">20+ acres</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-gray-900">Top Farmers by County</h3>
                  {farmersByCounty.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-indigo-600">#{index + 1}</div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-900">{item.county} County</div>
                        <div className="text-sm text-gray-600">{item.farmers} registered farmers</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-900">₭ {(item.loans / 1000000).toFixed(1)}M</div>
                        <div className="text-sm text-gray-600">Total loans</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {selectedReport === 'loans' && (
            <>
              {/* Loan Performance */}
              <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <DollarSign className="w-6 h-6 text-indigo-600" />
                  Loan Performance Status
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {loanPerformance.map((item, index) => (
                    <div key={index} className="border-2 border-gray-200 rounded-lg p-6 hover:border-indigo-600 transition">
                      <div className="text-gray-600 text-sm mb-2">{item.status}</div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">{item.count}</div>
                      <div className="text-sm font-semibold text-indigo-600">{item.percentage}% of total</div>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6">
                  <h3 className="font-bold text-gray-900 mb-4">Loan Breakdown by Amount</h3>
                  <div className="space-y-3">
                    {[
                      { range: 'Under ₭50K', count: 892, percentage: 35 },
                      { range: '₭50K - ₭100K', count: 765, percentage: 30 },
                      { range: '₭100K - ₭200K', count: 586, percentage: 23 },
                      { range: 'Over ₭200K', count: 304, percentage: 12 },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className="w-32 font-semibold">{item.range}</div>
                        <div className="flex-1 bg-gray-200 rounded-full h-6">
                          <div 
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 h-full rounded-full flex items-center px-3 text-white text-sm font-semibold"
                            style={{ width: `${item.percentage * 2}%` }}
                          >
                            {item.count}
                          </div>
                        </div>
                        <div className="w-20 text-right font-semibold text-gray-600">{item.percentage}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {selectedReport === 'trends' && (
            <>
              {/* Market Trends */}
              <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-indigo-600" />
                  Market Trends & Insights
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6">
                    <div className="text-green-600 font-semibold mb-2">📈 Growth Rate</div>
                    <div className="text-3xl font-bold text-gray-900">+15.3%</div>
                    <div className="text-sm text-gray-600 mt-1">Year over year</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6">
                    <div className="text-blue-600 font-semibold mb-2">💰 Avg Loan Request</div>
                    <div className="text-3xl font-bold text-gray-900">₭ 127K</div>
                    <div className="text-sm text-gray-600 mt-1">+8% from last quarter</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-gray-900">Popular Crops</h3>
                  {[
                    { crop: 'Maize', farmers: 987, trend: 'up' },
                    { crop: 'Tea', farmers: 756, trend: 'up' },
                    { crop: 'Coffee', farmers: 623, trend: 'stable' },
                    { crop: 'Potatoes', farmers: 445, trend: 'up' },
                    { crop: 'Beans', farmers: 398, trend: 'down' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="text-2xl">🌾</div>
                        <div>
                          <div className="font-bold text-gray-900">{item.crop}</div>
                          <div className="text-sm text-gray-600">{item.farmers} farmers</div>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        item.trend === 'up' ? 'bg-green-100 text-green-700' :
                        item.trend === 'down' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {item.trend === 'up' ? '↑ Growing' : item.trend === 'down' ? '↓ Declining' : '→ Stable'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default Reports;
