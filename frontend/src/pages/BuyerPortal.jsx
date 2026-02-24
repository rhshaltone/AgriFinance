import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, Home, User, Package, FileText, Settings, 
  Bell, LogOut, Search, Filter, MapPin, Star, TrendingUp,
  CheckCircle, Shield, Clock, DollarSign, Heart, Phone,
  Mail, AlertCircle, Download, Eye, MessageSquare, Upload,
  CreditCard, Calendar, BarChart3, Award, Truck, ChevronRight
} from 'lucide-react';

function BuyerPortal() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('marketplace');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(4);

  // Sample buyer data
  const buyerData = {
    name: 'Nakuru Traders Ltd',
    id: 'B-2024-001',
    verified: true,
    type: 'Business',
    memberSince: '2024-01-15'
  };

  const quickStats = [
    { label: 'Orders Placed', value: '45', icon: ShoppingCart, color: 'bg-blue-500' },
    { label: 'Active Orders', value: '3', icon: Clock, color: 'bg-amber-500' },
    { label: 'Total Spent', value: 'KES 2.5M', icon: DollarSign, color: 'bg-green-500' },
    { label: 'Saved Farmers', value: '12', icon: Heart, color: 'bg-red-500' }
  ];

  const navigationTabs = [
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingCart },
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'favorites', label: 'Saved Farmers', icon: Heart },
    { id: 'transactions', label: 'Transactions', icon: FileText },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const produceListings = [
    { 
      id: 1, 
      name: 'Fresh Maize', 
      farmer: 'John Kamau', 
      location: 'Nakuru',
      quantity: '500 kg',
      price: 80,
      rating: 4.8,
      verified: true,
      quality: 'Grade A',
      harvest: '2024-10-15'
    },
    { 
      id: 2, 
      name: 'Organic Tomatoes', 
      farmer: 'Mary Wanjiku', 
      location: 'Kiambu',
      quantity: '200 kg',
      price: 120,
      rating: 4.9,
      verified: true,
      quality: 'Premium',
      harvest: '2024-10-20'
    },
    { 
      id: 3, 
      name: 'Green Beans', 
      farmer: 'Peter Omondi', 
      location: 'Meru',
      quantity: '300 kg',
      price: 150,
      rating: 4.7,
      verified: true,
      quality: 'Grade A',
      harvest: '2024-10-18'
    },
    { 
      id: 4, 
      name: 'Avocados', 
      farmer: 'Sarah Njeri', 
      location: 'Murang\'a',
      quantity: '150 kg',
      price: 200,
      rating: 5.0,
      verified: true,
      quality: 'Premium',
      harvest: '2024-10-22'
    },
    { 
      id: 5, 
      name: 'Irish Potatoes', 
      farmer: 'David Kiprop', 
      location: 'Nyandarua',
      quantity: '800 kg',
      price: 60,
      rating: 4.6,
      verified: true,
      quality: 'Grade B',
      harvest: '2024-10-10'
    },
    { 
      id: 6, 
      name: 'Cabbage', 
      farmer: 'Grace Muthoni', 
      location: 'Nyeri',
      quantity: '400 kg',
      price: 40,
      rating: 4.8,
      verified: true,
      quality: 'Grade A',
      harvest: '2024-10-19'
    }
  ];

  const myOrders = [
    { id: 'ORD-001', product: 'Fresh Maize', farmer: 'John Kamau', quantity: '200 kg', amount: 'KES 16,000', status: 'Delivered', date: '2024-10-25' },
    { id: 'ORD-002', product: 'Tomatoes', farmer: 'Mary Wanjiku', quantity: '100 kg', amount: 'KES 12,000', status: 'In Transit', date: '2024-10-28' },
    { id: 'ORD-003', product: 'Avocados', farmer: 'Sarah Njeri', quantity: '50 kg', amount: 'KES 10,000', status: 'Processing', date: '2024-10-29' }
  ];

  const recentTransactions = [
    { date: '2024-10-28', type: 'Purchase', product: 'Maize', amount: 'KES -16,000', status: 'Completed', ref: 'MPE2024001' },
    { date: '2024-10-25', type: 'Purchase', product: 'Tomatoes', amount: 'KES -12,000', status: 'Completed', ref: 'MPE2024002' },
    { date: '2024-10-20', type: 'Purchase', product: 'Beans', amount: 'KES -22,000', status: 'Completed', ref: 'MPE2024003' }
  ];

  // Marketplace Section
  const renderMarketplace = () => (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by crop type, farmer, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
            <Filter className="w-5 h-5" />
            <span className="font-medium">Filters</span>
          </button>
        </div>
        
        {/* Filter Tags */}
        <div className="flex gap-2 flex-wrap">
          {['All', 'Vegetables', 'Grains', 'Fruits', 'Grade A Only', 'Verified Only'].map((filter, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                index === 0 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Produce Listings */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {produceListings.map((produce) => (
          <div key={produce.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
            <div className="h-48 bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center relative">
              <Package className="w-16 h-16 text-green-600" />
              {produce.verified && (
                <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full flex items-center gap-1 text-xs font-semibold">
                  <CheckCircle className="w-3 h-3" />
                  Verified
                </div>
              )}
              <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded text-xs font-semibold text-gray-700">
                {produce.quality}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-900 mb-2">{produce.name}</h3>
              
              <div className="space-y-2 text-sm mb-3">
                <div className="flex items-center justify-between text-gray-600">
                  <span>Farmer:</span>
                  <span className="font-semibold text-gray-900">{produce.farmer}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div 
                    className="flex items-center gap-1 text-gray-600 cursor-pointer hover:text-blue-600"
                    onClick={() => {
                      if (navigator.geolocation) {
                        navigator.geolocation.getCurrentPosition((pos) => {
                          const { latitude, longitude } = pos.coords;
                          window.open(`https://www.google.com/maps?q=${latitude},${longitude}`, '_blank');
                        }, () => window.open(`https://www.google.com/maps?q=${encodeURIComponent(produce.location)}`, '_blank'));
                      } else {
                        window.open(`https://www.google.com/maps?q=${encodeURIComponent(produce.location)}`, '_blank');
                      }
                    }}
                  >
                    <MapPin className="w-3 h-3" />
                    <span>{produce.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="font-semibold">{produce.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>Available:</span>
                  <span className="font-semibold text-gray-900">{produce.quantity}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-2xl font-bold text-green-600">KES {produce.price}</div>
                  <div className="text-xs text-gray-600">per kg</div>
                </div>
                <button className="p-2 text-gray-400 hover:text-red-500 transition">
                  <Heart className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-semibold">
                  Buy Now
                </button>
                <button 
                  onClick={() => { window.location.href = 'tel:+254700000000'; }}
                  className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition text-sm font-semibold"
                >
                  Contact
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Dashboard Section
  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full mb-4">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-semibold">Verified Buyer</span>
            </div>
            <h2 className="text-4xl font-bold mb-2">Welcome, {buyerData.name}</h2>
            <p className="text-blue-100">Member since {new Date(buyerData.memberSince).toLocaleDateString()}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-blue-100 mb-1">Buyer ID</div>
            <div className="text-2xl font-bold">{buyerData.id}</div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6">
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

      {/* Recent Orders */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900">Recent Orders</h3>
          <button 
            onClick={() => setActiveTab('orders')}
            className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1"
          >
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          {myOrders.slice(0, 3).map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover:border-blue-500 transition">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Package className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{order.product}</div>
                  <div className="text-sm text-gray-600">{order.farmer} • {order.quantity}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">{order.amount}</div>
                <div className={`text-sm ${
                  order.status === 'Delivered' ? 'text-green-600' :
                  order.status === 'In Transit' ? 'text-blue-600' : 'text-amber-600'
                }`}>
                  {order.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Orders Section
  const renderOrders = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">My Orders</h2>
        <div className="flex gap-2">
          {['All', 'Processing', 'In Transit', 'Delivered'].map((status, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                index === 0 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {myOrders.map((order) => (
          <div key={order.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-sm text-gray-600 mb-1">Order ID: {order.id}</div>
                <h3 className="text-xl font-bold text-gray-900">{order.product}</h3>
                <div className="text-sm text-gray-600 mt-1">
                  From: {order.farmer} • {order.quantity}
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">{order.amount}</div>
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-2 ${
                  order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                  order.status === 'In Transit' ? 'bg-blue-100 text-blue-700' : 
                  'bg-amber-100 text-amber-700'
                }`}>
                  {order.status}
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{order.date}</span>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium">
                  Track Order
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Profile Section
  const renderProfile = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Buyer Profile</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            <Upload className="w-4 h-4" />
            Edit Profile
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Business Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <User className="w-5 h-5 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-600">Company Name</div>
                  <div className="font-semibold">Nakuru Traders Ltd</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <CreditCard className="w-5 h-5 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-600">Business Registration</div>
                  <div className="font-semibold">BRN-2024-001</div>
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
                  <div className="font-semibold">info@nakurutraders.com</div>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Verification Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium">Business Registration</span>
                </div>
                <span className="text-green-600 text-sm font-semibold">Verified</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium">Phone Number</span>
                </div>
                <span className="text-green-600 text-sm font-semibold">Verified</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium">Email Address</span>
                </div>
                <span className="text-green-600 text-sm font-semibold">Verified</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Trust Score</span>
                </div>
                <span className="text-blue-600 text-lg font-bold">950/1000</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Transactions Section
  const renderTransactions = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Transaction History</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b">
              <tr className="text-left text-sm text-gray-600">
                <th className="pb-3">Date</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Product</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Reference</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {recentTransactions.map((tx, index) => (
                <tr key={index} className="border-b last:border-0">
                  <td className="py-3">{tx.date}</td>
                  <td className="py-3">{tx.type}</td>
                  <td className="py-3">{tx.product}</td>
                  <td className="py-3 font-semibold text-red-600">{tx.amount}</td>
                  <td className="py-3">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                      <CheckCircle className="w-3 h-3" />
                      {tx.status}
                    </span>
                  </td>
                  <td className="py-3 text-gray-600">{tx.ref}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
              <Shield className="w-5 h-5 text-gray-600" />
              <div>
                <div className="font-medium">Change Password</div>
                <div className="text-sm text-gray-600">Update your password regularly</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-gray-600" />
              <div>
                <div className="font-medium">Two-Factor Authentication</div>
                <div className="text-sm text-gray-600">Add extra security to your account</div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Notifications</h3>
        <div className="space-y-3">
          {['New produce available', 'Price drops', 'Order updates', 'Payment confirmations'].map((setting, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
              <span className="text-gray-700">{setting}</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'marketplace':
        return renderMarketplace();
      case 'dashboard':
        return renderDashboard();
      case 'orders':
        return renderOrders();
      case 'favorites':
        return renderDashboard(); // Placeholder
      case 'transactions':
        return renderTransactions();
      case 'profile':
        return renderProfile();
      case 'reports':
        return renderDashboard(); // Placeholder
      case 'settings':
        return renderSettings();
      default:
        return renderMarketplace();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">AgriFinance</h1>
                <p className="text-xs text-gray-600">Buyer Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/messages')}
                className="px-3 py-2 text-blue-700 hover:bg-blue-50 rounded-lg border border-blue-200 text-sm font-semibold"
              >
                Messages
              </button>
              <button 
                onClick={() => { setActiveTab('settings'); setNotifications(0); setTimeout(() => document.getElementById('settings')?.scrollIntoView({ behavior: 'smooth' }), 0); }}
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
                        ? 'bg-blue-50 text-blue-700 font-semibold'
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

export default BuyerPortal;
