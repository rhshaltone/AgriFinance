import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, Calendar, Bell, Package, Clock, 
  MapPin, Star, ArrowLeft, LogOut, Filter, Search
} from 'lucide-react';

function BuyerDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('available');
  const [searchQuery, setSearchQuery] = useState('');

  const availableProduce = [
    {
      id: 1,
      name: 'Fresh Maize',
      farmer: 'John Kamau',
      location: 'Nakuru County',
      quantity: '500 kg',
      pricePerKg: 'KES 45',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&q=80',
      status: 'available'
    },
    {
      id: 2,
      name: 'Organic Tomatoes',
      farmer: 'Mary Njeri',
      location: 'Kiambu County',
      quantity: '200 kg',
      pricePerKg: 'KES 80',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1546470427-e26264b2ca3e?w=400&q=80',
      status: 'available'
    },
    {
      id: 3,
      name: 'Fresh Potatoes',
      farmer: 'Peter Mwangi',
      location: 'Nyandarua County',
      quantity: '1000 kg',
      pricePerKg: 'KES 50',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80',
      status: 'available'
    }
  ];

  const upcomingProduce = [
    {
      id: 4,
      name: 'Green Beans',
      farmer: 'Jane Wambui',
      location: 'Meru County',
      quantity: '300 kg (estimated)',
      pricePerKg: 'KES 90',
      expectedDate: '2024-04-15',
      image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=400&q=80',
      status: 'upcoming'
    },
    {
      id: 5,
      name: 'Sweet Corn',
      farmer: 'David Ochieng',
      location: 'Trans Nzoia County',
      quantity: '800 kg (estimated)',
      pricePerKg: 'KES 55',
      expectedDate: '2024-04-20',
      image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=400&q=80',
      status: 'upcoming'
    }
  ];

  const myOrders = [
    {
      id: 101,
      name: 'Fresh Maize',
      quantity: '100 kg',
      total: 'KES 4,500',
      status: 'Delivered',
      date: '2024-03-20'
    },
    {
      id: 102,
      name: 'Organic Tomatoes',
      quantity: '50 kg',
      total: 'KES 4,000',
      status: 'In Transit',
      date: '2024-03-25'
    }
  ];

  const preOrders = [
    {
      id: 201,
      name: 'Green Beans',
      quantity: '100 kg',
      total: 'KES 9,000',
      expectedDate: '2024-04-15',
      farmer: 'Jane Wambui'
    }
  ];

  const handleBuyNow = (product) => {
    alert(`Purchasing ${product.name} from ${product.farmer}.\nTotal: ${product.pricePerKg} × ${product.quantity}`);
  };

  const handlePreOrder = (product) => {
    alert(`Pre-order placed for ${product.name}.\nYou will be notified when ready on ${product.expectedDate}`);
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
              <div className="bg-blue-500 p-2 rounded-lg">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Buyer Dashboard</h1>
                <p className="text-sm text-gray-600">Browse and purchase farm produce</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/buyer-login')}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Orders</p>
                <p className="text-3xl font-bold text-gray-900">{myOrders.length}</p>
              </div>
              <Package className="w-10 h-10 text-blue-500" />
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Pre-Orders</p>
                <p className="text-3xl font-bold text-gray-900">{preOrders.length}</p>
              </div>
              <Calendar className="w-10 h-10 text-green-500" />
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Available Now</p>
                <p className="text-3xl font-bold text-gray-900">{availableProduce.length}</p>
              </div>
              <ShoppingCart className="w-10 h-10 text-cyan-500" />
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Coming Soon</p>
                <p className="text-3xl font-bold text-gray-900">{upcomingProduce.length}</p>
              </div>
              <Clock className="w-10 h-10 text-amber-500" />
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search produce, farmers, locations..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg font-semibold transition">
              <Filter className="w-5 h-5" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('available')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'available'
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Available Now ({availableProduce.length})
            </button>
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'upcoming'
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Coming Soon ({upcomingProduce.length})
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'orders'
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              My Orders ({myOrders.length})
            </button>
            <button
              onClick={() => setActiveTab('preorders')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'preorders'
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Pre-Orders ({preOrders.length})
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'available' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableProduce.map((product) => (
              <div key={product.id} className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-gray-700">{product.rating}</span>
                  </div>
                  <p className="text-gray-600 mb-2">
                    <strong>Farmer:</strong> {product.farmer}
                  </p>
                  <p className="text-gray-600 mb-2 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {product.location}
                  </p>
                  <p className="text-gray-600 mb-2">
                    <strong>Available:</strong> {product.quantity}
                  </p>
                  <p className="text-2xl font-bold text-green-600 mb-4">{product.pricePerKg}/kg</p>
                  <button
                    onClick={() => handleBuyNow(product)}
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white py-3 rounded-lg font-semibold transition"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'upcoming' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingProduce.map((product) => (
              <div key={product.id} className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden">
                <div className="relative">
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover opacity-75" />
                  <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Coming Soon
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-2">
                    <strong>Farmer:</strong> {product.farmer}
                  </p>
                  <p className="text-gray-600 mb-2 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {product.location}
                  </p>
                  <p className="text-gray-600 mb-2">
                    <strong>Expected:</strong> {product.quantity}
                  </p>
                  <p className="text-gray-600 mb-2 flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <strong>Ready by:</strong> {product.expectedDate}
                  </p>
                  <p className="text-2xl font-bold text-green-600 mb-4">{product.pricePerKg}/kg</p>
                  <button
                    onClick={() => handlePreOrder(product)}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                  >
                    <Bell className="w-5 h-5" />
                    Pre-Order & Get Notified
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h2>
            <div className="space-y-4">
              {myOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-bold text-gray-900">{order.name}</h3>
                    <p className="text-sm text-gray-600">Quantity: {order.quantity}</p>
                    <p className="text-sm text-gray-600">Date: {order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{order.total}</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'preorders' && (
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">My Pre-Orders</h2>
            <div className="space-y-4">
              {preOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <div>
                    <h3 className="font-bold text-gray-900">{order.name}</h3>
                    <p className="text-sm text-gray-600">Farmer: {order.farmer}</p>
                    <p className="text-sm text-gray-600">Quantity: {order.quantity}</p>
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Expected: {order.expectedDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{order.total}</p>
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-semibold">
                      <Bell className="w-4 h-4" />
                      Awaiting
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BuyerDashboard;
