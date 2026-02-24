import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, LayoutDashboard, Users, BarChart3, Settings, FileText, Database } from 'lucide-react';

function AdminAccess() {
  const navigate = useNavigate();

  const adminPages = [
    {
      title: 'Unified Dashboard',
      description: 'Complete platform overview with all metrics',
      icon: LayoutDashboard,
      path: '/dashboard',
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      title: 'Farmer Dashboard',
      description: 'Farmer-specific view with farm management',
      icon: Users,
      path: '/farmer',
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      title: 'SACCO Dashboard',
      description: 'SACCO officer view with cooperative management',
      icon: Database,
      path: '/sacco',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      title: 'Admin Panel',
      description: 'Full administrative controls and settings',
      icon: Shield,
      path: '/admin',
      color: 'bg-red-600 hover:bg-red-700'
    },
    {
      title: 'Reports & Analytics',
      description: 'Detailed reports and data analysis',
      icon: BarChart3,
      path: '/reports',
      color: 'bg-indigo-600 hover:bg-indigo-700'
    },
    {
      title: 'Admin Dashboard',
      description: 'Administrative dashboard with oversight',
      icon: Settings,
      path: '/admin-dashboard',
      color: 'bg-gray-700 hover:bg-gray-800'
    }
  ];

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        backgroundImage: `linear-gradient(to bottom right, rgba(6, 78, 59, 0.95), rgba(22, 101, 52, 0.92), rgba(6, 78, 59, 0.95)), url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-6">
            <Shield className="w-8 h-8 text-yellow-400" />
            <span className="text-2xl font-bold text-white">Admin Full Access</span>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            Welcome, Administrator
          </h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            You have unrestricted access to all platform features. No verification or documents required.
          </p>
        </div>

        {/* Access Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {adminPages.map((page, index) => (
            <button
              key={index}
              onClick={() => navigate(page.path)}
              className={`${page.color} text-white rounded-xl p-6 shadow-2xl transform hover:scale-105 transition duration-200 text-left`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="bg-white/20 p-3 rounded-lg">
                  <page.icon className="w-8 h-8" />
                </div>
                <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
                  FULL ACCESS
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{page.title}</h3>
              <p className="text-white/90 text-sm">{page.description}</p>
            </button>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <FileText className="w-6 h-6" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={() => navigate('/')}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-lg transition"
            >
              🏠 Home
            </button>
            <button 
              onClick={() => navigate('/partners')}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-lg transition"
            >
              🤝 Partners
            </button>
            <button 
              onClick={() => navigate('/profile-setup')}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-lg transition"
            >
              👤 Profile Setup
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-lg transition"
            >
              🔐 Login Page
            </button>
          </div>
        </div>

        {/* Admin Features Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-500/20 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-yellow-400/50">
            <Shield className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-100 font-semibold">
              ✓ No Verification Required • ✓ Full Platform Access • ✓ Admin Privileges
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminAccess;
