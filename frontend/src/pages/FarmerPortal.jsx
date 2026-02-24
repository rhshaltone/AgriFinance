import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sprout, Home, User, Package, DollarSign, TrendingUp, 
  ShoppingCart, Users, FileText, Settings, Bell, LogOut,
  MapPin, Navigation, Cloud, Activity, AlertCircle,
  CheckCircle, Calendar, ArrowRight, BarChart3, Shield,
  Upload, Camera, Edit, Save, X, Phone, Mail, CreditCard,
  Download, Filter, Search, Plus, Eye, MessageSquare,
  Star, Lock, Smartphone, Key, ChevronRight, Droplets,
  Sun, Wind, Leaf
} from 'lucide-react';

function FarmerPortal() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notifications, setNotifications] = useState(3);

  // Sample farmer data - will be replaced with API calls
  const farmerData = {
    name: 'John Kamau',
    id: 'F-2024-001',
    location: 'Nakuru County',
    verified: true,
    farmSize: '5 acres',
    creditScore: 750,
    memberSince: '2024-01-15'
  };

  const quickStats = [
    { label: 'Farm Size', value: '5 acres', icon: MapPin, color: 'bg-blue-500' },
    { label: 'Credit Score', value: '750', icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Active Loans', value: 'KES 150K', icon: DollarSign, color: 'bg-purple-500' },
    { label: 'Produce Listed', value: '3', icon: Package, color: 'bg-amber-500' }
  ];

  const recentTransactions = [
    { date: '2024-10-28', type: 'Sale', amount: 'KES 45,000', status: 'Completed', buyer: 'Nakuru Traders' },
    { date: '2024-10-25', type: 'Loan Payment', amount: 'KES -5,000', status: 'Completed', buyer: 'Equity Bank' },
    { date: '2024-10-20', type: 'Sale', amount: 'KES 32,000', status: 'Completed', buyer: 'Local Market' }
  ];

  const aiInsights = [
    { type: 'recommendation', message: 'Consider applying fertilizer this week for optimal maize growth', icon: Sprout, color: 'text-green-600 bg-green-50' },
    { type: 'weather', message: 'Rainfall expected tomorrow - ensure proper drainage', icon: Cloud, color: 'text-blue-600 bg-blue-50' },
    { type: 'finance', message: 'Your credit score improved by 15 points this month', icon: TrendingUp, color: 'text-purple-600 bg-purple-50' },
    { type: 'alert', message: 'Loan payment due in 5 days - KES 5,000', icon: AlertCircle, color: 'text-amber-600 bg-amber-50' }
  ];

  const navigationTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'produce', label: 'Produce Management', icon: Package },
    { id: 'transactions', label: 'Transactions', icon: FileText },
    { id: 'loans', label: 'Loans & Credit', icon: DollarSign },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingCart },
    { id: 'sacco', label: 'My SACCO', icon: Users },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full mb-4">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-semibold">Verified Farmer</span>
            </div>
            <h2 className="text-4xl font-bold mb-2">Welcome Back, {farmerData.name}</h2>
            <p className="text-green-100 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              {farmerData.location} • Member since {new Date(farmerData.memberSince).toLocaleDateString()}
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm text-green-100 mb-1">Farmer ID</div>
            <div className="text-2xl font-bold">{farmerData.id}</div>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* AI Insights */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Activity className="w-6 h-6 text-indigo-600" />
          AI Insights & Recommendations
        </h3>
        <div className="space-y-3">
          {aiInsights.map((insight, index) => (
            <div key={index} className={`flex items-start gap-3 p-4 rounded-lg ${insight.color}`}>
              <insight.icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p className="text-gray-900 text-sm">{insight.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-600" />
            Recent Transactions
          </h3>
          <button 
            onClick={() => setActiveTab('transactions')}
            className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1"
          >
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b">
              <tr className="text-left text-sm text-gray-600">
                <th className="pb-3">Date</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Details</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {recentTransactions.map((tx, index) => (
                <tr key={index} className="border-b last:border-0">
                  <td className="py-3">{tx.date}</td>
                  <td className="py-3">{tx.type}</td>
                  <td className={`py-3 font-semibold ${tx.amount.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                    {tx.amount}
                  </td>
                  <td className="py-3">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                      <CheckCircle className="w-3 h-3" />
                      {tx.status}
                    </span>
                  </td>
                  <td className="py-3 text-gray-600">{tx.buyer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Profile Section
  const renderProfile = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Farmer Profile</h2>
          <button 
            onClick={() => navigate('/profile-setup')}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            <Edit className="w-4 h-4" />
            Edit Profile
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Personal Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <User className="w-5 h-5 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-600">Full Name</div>
                  <div className="font-semibold">John Kamau Mwangi</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <CreditCard className="w-5 h-5 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-600">National ID</div>
                  <div className="font-semibold">12345678</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Phone className="w-5 h-5 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-600">Phone Number</div>
                  <div className="font-semibold">+254 700 000 000</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-600">Email</div>
                  <div className="font-semibold">john@example.com</div>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Farm Information</h3>
            <div className="space-y-3">
              <div 
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-green-50"
                onClick={() => {
                  if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition((pos) => {
                      const { latitude, longitude } = pos.coords;
                      window.open(`https://www.google.com/maps?q=${latitude},${longitude}`, '_blank');
                    }, () => window.open('https://www.google.com/maps?q=Nakuru%20County%2C%20Njoro', '_blank'));
                  } else {
                    window.open('https://www.google.com/maps?q=Nakuru%20County%2C%20Njoro', '_blank');
                  }
                }}
              >
                <MapPin className="w-5 h-5 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-600">Location</div>
                  <div className="font-semibold">Nakuru County, Njoro</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Leaf className="w-5 h-5 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-600">Farm Size</div>
                  <div className="font-semibold">5 acres</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Sprout className="w-5 h-5 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-600">Main Crops</div>
                  <div className="font-semibold">Maize, Beans, Vegetables</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Users className="w-5 h-5 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-600">SACCO Membership</div>
                  <div className="font-semibold">Nakuru Farmers SACCO</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t">
          <h3 className="font-semibold text-gray-900 mb-4">Documents</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <div className="text-sm font-semibold text-gray-900">National ID</div>
              <div className="text-xs text-green-600 mt-1">✓ Verified</div>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <div className="text-sm font-semibold text-gray-900">Land Title</div>
              <div className="text-xs text-green-600 mt-1">✓ Verified</div>
            </div>
            <div 
              onClick={() => document.getElementById('docUpload')?.click()}
              className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-green-500 cursor-pointer transition"
            >
              <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <div className="text-sm font-semibold text-gray-700">Add Document</div>
              <input 
                id="docUpload" 
                type="file" 
                accept="image/*,application/pdf"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) alert(`Document added: ${file.name}`);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Produce Management Section
  const renderProduce = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Produce Management</h2>
        <button 
          onClick={() => document.getElementById('cameraCapture')?.click()}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          <Plus className="w-4 h-4" />
          Add New Produce
        </button>
        <input 
          id="cameraCapture" 
          type="file" 
          accept="image/*" 
          capture="environment" 
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) alert(`New produce added with photo: ${file.name}`);
          }}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((item) => (
          <div key={item} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
            <div className="h-48 bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
              <Camera className="w-16 h-16 text-green-600" />
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-gray-900">Maize Harvest</h3>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">Active</span>
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Quantity:</span>
                  <span className="font-semibold">500 kg</span>
                </div>
                <div className="flex justify-between">
                  <span>Price/kg:</span>
                  <span className="font-semibold">KES 80</span>
                </div>
                <div className="flex justify-between">
                  <span>Harvest Date:</span>
                  <span className="font-semibold">2024-10-15</span>
                </div>
              </div>
              <button 
                onClick={() => alert('Produce listed on marketplace')}
                className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
              >
                List on Marketplace
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Loans & Credit Section
  const renderLoans = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Credit Score</h2>
        <div className="flex items-end gap-4">
          <div className="text-6xl font-bold">750</div>
          <div className="pb-2">
            <div className="text-sm text-purple-100">Excellent</div>
            <div className="text-xs text-purple-200">+15 this month</div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-4">Active Loan</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Loan Amount:</span>
              <span className="font-bold">KES 150,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Paid:</span>
              <span className="font-bold text-green-600">KES 90,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Remaining:</span>
              <span className="font-bold text-amber-600">KES 60,000</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
              <div className="bg-green-600 h-2 rounded-full" style={{width: '60%'}}></div>
            </div>
            <div className="text-sm text-gray-600 text-center">60% paid</div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-4">Loan Offers</h3>
          <div className="space-y-3">
            <div className="p-4 border-2 border-green-200 rounded-lg hover:border-green-500 cursor-pointer transition">
              <div className="flex justify-between items-start mb-2">
                <div className="font-bold">KES 200,000</div>
                <div className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Pre-approved</div>
              </div>
              <div className="text-sm text-gray-600">12% interest • 12 months</div>
              <button className="w-full mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm">
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Marketplace Section  
  const renderMarketplace = () => (
    <div className="space-y-6">
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search produce..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
            <div className="h-40 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
              <Package className="w-12 h-12 text-amber-600" />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-bold text-gray-900">Fresh Tomatoes</h3>
                  <div 
                    className="flex items-center gap-1 text-xs text-gray-600 mt-1 cursor-pointer hover:text-green-700"
                    onClick={() => {
                      if (navigator.geolocation) {
                        navigator.geolocation.getCurrentPosition((pos) => {
                          const { latitude, longitude } = pos.coords;
                          window.open(`https://www.google.com/maps?q=${latitude},${longitude}`, '_blank');
                        }, () => window.open('https://www.google.com/maps?q=Nakuru', '_blank'));
                      } else {
                        window.open('https://www.google.com/maps?q=Nakuru', '_blank');
                      }
                    }}
                  >
                    <MapPin className="w-3 h-3" />
                    <span>Nakuru</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-green-600">KES 120</div>
                  <div className="text-xs text-gray-600">per kg</div>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-3">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm font-semibold">4.8</span>
                <span className="text-xs text-gray-600">(24 reviews)</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => navigate(`/chat?with=${encodeURIComponent('Tomato Seller')}&role=farmer`)}
                  className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition text-sm"
                >
                  Message
                </button>
                <button 
                  onClick={() => { window.location.href = 'tel:+254700000000'; }}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                >
                  Call
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // SACCO Section
  const renderSACCO = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Nakuru Farmers SACCO</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
            <div className="text-blue-600 text-sm mb-1">Total Members</div>
            <div className="text-3xl font-bold">245</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
            <div className="text-green-600 text-sm mb-1">Group Savings</div>
            <div className="text-3xl font-bold">2.5M</div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
            <div className="text-purple-600 text-sm mb-1">Active Loans</div>
            <div className="text-3xl font-bold">34</div>
          </div>
          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4">
            <div className="text-amber-600 text-sm mb-1">Your Shares</div>
            <div className="text-3xl font-bold">15K</div>
          </div>
        </div>
        
        <div className="border-t pt-4">
          <h3 className="font-semibold text-gray-900 mb-3">Recent Activity</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span>Monthly contribution received</span>
              <span className="font-semibold text-green-600">+KES 2,000</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span>Dividend payout - Q3 2024</span>
              <span className="font-semibold text-green-600">+KES 1,500</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Reports Section
  const renderReports = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
        <button 
          onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          <Download className="w-4 h-4" />
          Export PDF
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Income Summary</h3>
          <div className="text-4xl font-bold text-green-600 mb-2">KES 245K</div>
          <div className="text-sm text-gray-600">Total income this year</div>
          <div className="mt-4 pt-4 border-t space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Produce Sales:</span>
              <span className="font-semibold">KES 180K</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Subsidies:</span>
              <span className="font-semibold">KES 65K</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Expenses</h3>
          <div className="text-4xl font-bold text-red-600 mb-2">KES 95K</div>
          <div className="text-sm text-gray-600">Total expenses this year</div>
          <div className="mt-4 pt-4 border-t space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Loan Payments:</span>
              <span className="font-semibold">KES 60K</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Farm Inputs:</span>
              <span className="font-semibold">KES 35K</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Net Profit</h3>
          <div className="text-4xl font-bold text-blue-600 mb-2">KES 150K</div>
          <div className="text-sm text-gray-600">Profit this year</div>
          <div className="mt-4 pt-4 border-t">
            <div className="flex items-center gap-2 text-sm text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span>+23% from last year</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Available Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {['Monthly Income Statement', 'Loan Repayment Schedule', 'Produce Sales Report', 'Annual Tax Summary'].map((report, index) => (
            <button 
              key={index} 
              onClick={() => {
                const content = `Report: ${report}\nGenerated: ${new Date().toLocaleString()}\n\nSample data...`;
                const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = report.replace(/\s+/g, '_') + '.txt';
                document.body.appendChild(a);
                a.click();
                a.remove();
                URL.revokeObjectURL(url);
              }}
              className="flex items-center justify-between p-4 border rounded-lg hover:border-green-500 transition cursor-pointer text-left"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-600" />
                <span className="font-medium">{report}</span>
              </div>
              <Download className="w-5 h-5 text-gray-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // Settings Section
  const renderSettings = () => (
    <div id="settings" className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
      
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Security</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-gray-600" />
              <div>
                <div className="font-medium">Change Password</div>
                <div className="text-sm text-gray-600">Update your password regularly</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-gray-600" />
              <div>
                <div className="font-medium">Two-Factor Authentication</div>
                <div className="text-sm text-gray-600">Add extra security to your account</div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
            </label>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Notifications</h3>
        <div className="space-y-3">
          {['Loan payment reminders', 'Weather alerts', 'Market price updates', 'New buyer messages'].map((setting, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
              <span className="text-gray-700">{setting}</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'profile':
        return renderProfile();
      case 'produce':
        return renderProduce();
      case 'transactions':
        return renderDashboard(); // Use dashboard's transaction table for now
      case 'loans':
        return renderLoans();
      case 'marketplace':
        return renderMarketplace();
      case 'sacco':
        return renderSACCO();
      case 'reports':
        return renderReports();
      case 'settings':
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-600 p-2 rounded-lg">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">AgriFinance</h1>
                <p className="text-xs text-gray-600">Farmer Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/messages')}
                className="px-3 py-2 text-green-700 hover:bg-green-50 rounded-lg border border-green-200 text-sm font-semibold"
              >
                Messages
              </button>
              <button 
                onClick={() => { setNotifications(0); navigate('/farmer-notifications'); }}
                className="relative p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
              >
                <Bell className="w-6 h-6" />
                {notifications > 0 && (
                  <span className="absolute top-1 right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>
              <button
                onClick={() => navigate('/login')}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden md:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm p-4 sticky top-24">
              <nav className="space-y-2">
                {navigationTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                      activeTab === tab.id
                        ? 'bg-green-50 text-green-700 font-semibold'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span className="text-sm">{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FarmerPortal;
