import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, ShoppingCart, Building2, Shield, ArrowLeft } from 'lucide-react';

function RoleSelector() {
  const navigate = useNavigate();

  const roles = [
    {
      id: 'farmer',
      title: 'Farmer',
      description: 'Manage your farm, apply for loans, track crops',
      icon: Sprout,
      color: 'from-green-500 to-emerald-600',
      hoverColor: 'hover:from-green-600 hover:to-emerald-700',
      path: '/farmer-login'
    },
    {
      id: 'buyer',
      title: 'Buyer',
      description: 'Browse produce, buy or pre-order farm products',
      icon: ShoppingCart,
      color: 'from-blue-500 to-cyan-600',
      hoverColor: 'hover:from-blue-600 hover:to-cyan-700',
      path: '/buyer-login'
    },
    {
      id: 'financial',
      title: 'Financial Institution',
      description: 'Banks, SACCOs, Microfinance - Manage loans',
      icon: Building2,
      color: 'from-purple-500 to-indigo-600',
      hoverColor: 'hover:from-purple-600 hover:to-indigo-700',
      path: '/financial-login'
    },
    {
      id: 'admin',
      title: 'System Admin',
      description: 'Platform administration and oversight',
      icon: Shield,
      color: 'from-slate-600 to-slate-800',
      hoverColor: 'hover:from-slate-700 hover:to-slate-900',
      path: '/admin-login'
    }
  ];

  return (
    <div 
      className="flex items-center justify-center p-4"
      style={{
        minHeight: '100vh',
        backgroundImage: `linear-gradient(135deg, rgba(0, 100, 0, 0.45), rgba(0, 168, 107, 0.45)), url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
          <div className="flex justify-center mb-4">
            <div className="bg-white p-4 rounded-2xl shadow-2xl">
              <Sprout className="w-12 h-12 text-green-600" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Welcome to AgriFinance
          </h1>
          <p className="text-xl text-white/90">
            Select your role to continue
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <button
                key={role.id}
                onClick={() => navigate(role.path)}
                className="group relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-3xl"
              >
                {/* Icon */}
                <div className={`bg-gradient-to-br ${role.color} ${role.hoverColor} p-4 rounded-xl inline-flex mb-6 transition-all duration-300`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {role.title}
                </h2>

                {/* Description */}
                <p className="text-gray-600 mb-6">
                  {role.description}
                </p>

                {/* CTA */}
                <div className={`bg-gradient-to-r ${role.color} text-white px-6 py-3 rounded-lg font-semibold group-hover:shadow-lg transition-all duration-300`}>
                  Continue as {role.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-white/80">
            Don't have an account?{' '}
            <button
              onClick={() => navigate('/register')}
              className="text-white font-semibold underline hover:text-white/90"
            >
              Register here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RoleSelector;
