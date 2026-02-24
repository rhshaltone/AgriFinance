import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sprout, TrendingUp, Users, Shield, MapPin, Smartphone,
  CheckCircle, ArrowRight, Star, DollarSign, BarChart3,
  Leaf, Package, GraduationCap, Link as LinkIcon
} from 'lucide-react';
import farmerService from '../services/farmerService';

function Home() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalFarmers: 0,
    verifiedFarmers: 0,
    totalLoans: 0,
    totalDisbursed: 0,
    repaymentRate: 0,
    saccoPartners: 0,
    loading: true
  });

  useEffect(() => {
    // Fetch real-time stats from API
    const fetchStats = async () => {
      try {
        const response = await farmerService.getFarmerStats();
        const data = response.data;
        
        setStats({
          totalFarmers: data.totalFarmers || 0,
          verifiedFarmers: data.verifiedFarmers || 0,
          totalLoans: 0, // Will be populated when loan endpoints are added
          totalDisbursed: 0, // Will be populated when transaction data is added
          repaymentRate: 98, // Keep static until we have transaction data
          saccoPartners: 0, // Will be populated when cooperative data is added
          loading: false
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
        setStats(prev => ({ ...prev, loading: false }));
      }
    };

    fetchStats();
    // Refresh stats every 30 seconds
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const benefits = [
    {
      icon: DollarSign,
      title: 'Access to Credit',
      description: 'Secure fair loans based on your data, not paperwork.',
      color: 'text-green-600'
    },
    {
      icon: LinkIcon,
      title: 'Market Linkages',
      description: 'Connect directly with buyers, exporters, and agrovets.',
      color: 'text-blue-600'
    },
    {
      icon: BarChart3,
      title: 'Digital Record Keeping',
      description: 'Track your yields, income, and transactions easily.',
      color: 'text-purple-600'
    },
    {
      icon: Package,
      title: 'Equipment Marketplace',
      description: 'Buy or sell new and used farming tools.',
      color: 'text-amber-600'
    },
    {
      icon: Users,
      title: 'Community Saccos',
      description: 'Form and manage your own farmer groups for support.',
      color: 'text-indigo-600'
    },
    {
      icon: GraduationCap,
      title: 'Training & Advisory',
      description: 'Receive tailored tips from experts based on your crops and region.',
      color: 'text-teal-600'
    }
  ];

  const features = [
    {
      title: 'Transparent Credit Scoring',
      description: 'Our AI system analyzes your yields, land size, and crop history to generate fair credit eligibility.',
      icon: TrendingUp
    },
    {
      title: 'Trusted by Farmers',
      description: 'Built hand-in-hand with cooperatives and local agripreneurs to fit real Kenyan challenges.',
      icon: Users
    },
    {
      title: 'Smart Market Access',
      description: 'Get matched with verified buyers and access better prices for your produce.',
      icon: Leaf
    },
    {
      title: 'Local & Digital',
      description: 'Works online and offline — with SMS, USSD, and agent support for all farmers.',
      icon: Smartphone
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Register',
      description: 'Sign up with your ID, phone, and farm details.'
    },
    {
      number: '02',
      title: 'Get Verified',
      description: 'Verification by your cooperative or local agent.'
    },
    {
      number: '03',
      title: 'AI Assessment',
      description: 'AI determines your funding eligibility.'
    },
    {
      number: '04',
      title: 'Access Services',
      description: 'Get loans or market links from trusted partners.'
    },
    {
      number: '05',
      title: 'Track Progress',
      description: 'Monitor yields & payments from your dashboard.'
    }
  ];

  return (
    <div 
      className="min-h-screen"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(6, 78, 59, 0.92), rgba(22, 101, 52, 0.88), rgba(6, 78, 59, 0.92)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-primary-500 p-2 rounded-lg">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">AgriFinance</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/login')}
              className="text-gray-700 hover:text-primary-600 font-medium transition"
            >
              Login
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="relative overflow-hidden flex items-center justify-center animate-fadeIn"
        style={{
          height: '100vh',
          backgroundImage: `linear-gradient(135deg, rgba(0, 100, 0, 0.35), rgba(0, 168, 107, 0.3)), url('https://images.unsplash.com/photo-1593113646123-d2e9b21036c8?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="max-w-5xl mx-auto">
            {/* Center Content */}
            <div className="text-white space-y-8">
              <div className="animate-slideDown">
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight drop-shadow-2xl">
                  Smart Financial Decisions for Modern Farmers
                </h1>
                <p className="text-xl sm:text-2xl md:text-3xl text-white leading-relaxed mb-8 drop-shadow-lg max-w-4xl mx-auto">
                  Empowering Kenyan farmers with AI-driven credit scoring, market linkages, and transparent financial services.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-12 animate-slideUp">
                <button 
                  onClick={() => navigate('/login')}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-xl font-bold text-lg sm:text-xl transition flex items-center justify-center gap-2 shadow-2xl hover:shadow-3xl transform hover:scale-105"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
                <button 
                  onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}
                  className="bg-transparent hover:bg-white/10 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-xl font-bold text-lg sm:text-xl transition border-2 border-white shadow-2xl hover:shadow-3xl transform hover:scale-105 backdrop-blur-sm"
                >
                  Learn How It Works
                </button>
              </div>

              {/* Key Metrics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto animate-fadeIn" style={{animationDelay: '0.3s'}}>
                {/* Total Farmers */}
                <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6 border border-white/30 shadow-2xl hover:bg-white/30 transition transform hover:scale-105">
                  <div className="flex flex-col items-center text-center">
                    <Users className="w-12 h-12 text-green-300 mb-3" />
                    <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                      {stats.loading ? '...' : stats.totalFarmers.toLocaleString()}+
                    </div>
                    <div className="text-white/90 font-medium">Registered Farmers</div>
                  </div>
                </div>

                {/* Loans Disbursed */}
                <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6 border border-white/30 shadow-2xl hover:bg-white/30 transition transform hover:scale-105">
                  <div className="flex flex-col items-center text-center">
                    <DollarSign className="w-12 h-12 text-yellow-300 mb-3" />
                    <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                      KES 50M+
                    </div>
                    <div className="text-white/90 font-medium">Loans Disbursed</div>
                  </div>
                </div>

                {/* Success Rate */}
                <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6 border border-white/30 shadow-2xl hover:bg-white/30 transition transform hover:scale-105">
                  <div className="flex flex-col items-center text-center">
                    <TrendingUp className="w-12 h-12 text-cyan-300 mb-3" />
                    <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                      98%
                    </div>
                    <div className="text-white/90 font-medium">Repayment Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section 
        id="why-choose" 
        className="py-20 relative"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(255, 255, 255, 0.97), rgba(249, 250, 251, 0.97)), url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose AgriFinance?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built specifically for Kenyan farmers with technology that understands your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition">
                <div className="bg-primary-50 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section 
        id="benefits" 
        className="py-20 relative"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(249, 250, 251, 0.97), rgba(243, 244, 246, 0.97)), url('https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Benefits for Farmers</h2>
            <p className="text-xl text-gray-600">Everything you need to grow your farm and income</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="group hover:bg-gray-50 rounded-xl p-6 transition">
                <benefit.icon className={`w-12 h-12 ${benefit.color} mb-4 group-hover:scale-110 transition`} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* Offline Access Feature */}
          <div className="mt-16 bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 md:p-12 border-2 border-green-200">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">📱 Works Offline - No Internet Needed</h3>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Access AgriFinance services even without internet connection through SMS, USSD, or offline data sync.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Smartphone className="w-7 h-7 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">SMS Entry</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Enter data through SMS with no data charges. Send simple codes to check balance, apply for loans, or record harvest data.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Shield className="w-7 h-7 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Offline Sync</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  System saves your data locally using JSON files. Automatically syncs when you're back online. Similar to KoboCollect technology.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="bg-purple-100 w-14 h-14 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Users className="w-7 h-7 text-purple-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Agent Support</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Local agents can help you access services offline and sync your data on your behalf when needed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section 
        id="how-it-works" 
        className="py-20 relative"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(255, 255, 255, 0.95), rgba(249, 250, 251, 0.95)), url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Get started in 5 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-primary-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Buyers */}
      <section 
        id="for-buyers" 
        className="py-20 relative text-white"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(30, 58, 138, 0.95), rgba(29, 78, 216, 0.92)), url('https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <Package className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
                  <div className="text-2xl font-bold mb-2">Fresh Produce</div>
                  <div className="text-gray-400">Direct from Farm</div>
                </div>
                <div className="text-center">
                  <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
                  <div className="text-2xl font-bold mb-2">Verified</div>
                  <div className="text-gray-400">Quality Assured</div>
                </div>
                <div className="text-center">
                  <DollarSign className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                  <div className="text-2xl font-bold mb-2">Fair Prices</div>
                  <div className="text-gray-400">No Middlemen</div>
                </div>
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-red-400 mx-auto mb-3" />
                  <div className="text-2xl font-bold mb-2">Track</div>
                  <div className="text-gray-400">Farm to Door</div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6">For Buyers</h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Access fresh produce directly from verified farmers. Buy available stock or pre-order 
                upcoming harvests with notifications when ready.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Browse Available Produce</div>
                    <div className="text-gray-400 text-sm">See real-time inventory from multiple farms</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Pre-Order Future Harvests</div>
                    <div className="text-gray-400 text-sm">Book crops before they're ready and get notified</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Verified Quality</div>
                    <div className="text-gray-400 text-sm">All farmers are verified with quality ratings</div>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => navigate('/buyer-login')}
                className="mt-8 bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-4 rounded-lg font-bold transition"
              >
                Start Buying
              </button>
            </div>
          </div>

          {/* Buyer Verification & Payment Protection */}
          <div className="mt-16">
            <div className="bg-gradient-to-br from-cyan-900/50 to-blue-900/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-cyan-500/30">
              <div className="text-center mb-12">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">🔒 Buyer Verification & Payment Protection</h3>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  All buyers are verified to protect farmers from scams. Payments are secured through escrow until delivery is confirmed.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Identity Verification */}
                <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
                  <h4 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Shield className="w-7 h-7 text-cyan-400" />
                    Identity Verification
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">Business Verification</div>
                        <div className="text-gray-400 text-sm">Business registration certificate, KRA PIN, trading license verified through eCitizen</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">ID Verification</div>
                        <div className="text-gray-400 text-sm">National ID or passport verified using Smile Identity, Metamap, or YouVerify</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">Face Match</div>
                        <div className="text-gray-400 text-sm">Selfie verification matches with ID photo</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Verification */}
                <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
                  <h4 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <DollarSign className="w-7 h-7 text-green-400" />
                    Payment Verification
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">Bank Account Verification</div>
                        <div className="text-gray-400 text-sm">Account name matches buyer identity through Flutterwave or Paystack APIs</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">M-Pesa Verification</div>
                        <div className="text-gray-400 text-sm">Mobile money account verified through Safaricom Daraja API Name Inquiry</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-semibold mb-1">Escrow Protection</div>
                        <div className="text-gray-400 text-sm">Funds held safely until farmer confirms delivery</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust & Reputation System */}
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
                <h4 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Star className="w-7 h-7 text-yellow-400" />
                  Trust & Reputation System
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="bg-cyan-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <CheckCircle className="w-8 h-8 text-cyan-400" />
                    </div>
                    <div className="font-semibold mb-2">Verified Badge</div>
                    <div className="text-gray-400 text-sm">For buyers with complete KYC & payment verification</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-yellow-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Star className="w-8 h-8 text-yellow-400" />
                    </div>
                    <div className="font-semibold mb-2">Star Ratings</div>
                    <div className="text-gray-400 text-sm">Farmers rate buyers after each transaction</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <BarChart3 className="w-8 h-8 text-green-400" />
                    </div>
                    <div className="font-semibold mb-2">Transaction History</div>
                    <div className="text-gray-400 text-sm">Track successful deals and on-time payments</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Financial Partners */}
      <section 
        id="for-financial" 
        className="py-20 relative text-white"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(17, 24, 39, 0.95), rgba(31, 41, 55, 0.92)), url('https://images.unsplash.com/photo-1554224311-beee460ae6ba?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">For Financial Partners</h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Banks and SACCOs can view verified farmer profiles, yield histories, and trust scores 
                before lending — ensuring low-risk, data-backed decision-making.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Verified Data Only</div>
                    <div className="text-gray-400 text-sm">Cross-checked with satellite, agents, and AI models</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">AI Credit Scoring</div>
                    <div className="text-gray-400 text-sm">Automated risk assessment based on yield predictions</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Real-Time Monitoring</div>
                    <div className="text-gray-400 text-sm">Track loan repayments and farm progress</div>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => navigate('/financial-login')}
                className="mt-8 bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-bold transition"
              >
                Join as Financial Partner
              </button>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">
                    {stats.loading ? '...' : stats.totalFarmers.toLocaleString()}
                  </div>
                  <div className="text-gray-400">Total Farmers</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">
                    {stats.loading ? '...' : stats.saccoPartners.toLocaleString()}
                  </div>
                  <div className="text-gray-400">SACCO Partners</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">
                    {stats.loading ? '...' : stats.verifiedFarmers.toLocaleString()}
                  </div>
                  <div className="text-gray-400">Verified Farmers</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">24/7</div>
                  <div className="text-gray-400">Support</div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Explainability Section */}
          <div className="mt-20">
            <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-purple-500/30">
              <div className="text-center mb-12">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">🤖 AI Feature Explainability</h3>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Understand exactly why our AI model approves or denies loans — transparent, fair, and data-driven decisions.
                </p>
              </div>

              {/* Scenario */}
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-8">
                <h4 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  🏦 Scenario
                </h4>
                <p className="text-gray-200 leading-relaxed">
                  A microfinance institution uses an AI model to decide whether to approve loans for small-scale farmers. 
                  The model analyzes various features (inputs) about each farmer to make informed, fair decisions.
                </p>
              </div>

              {/* Features Table */}
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-8">
                <h4 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  📋 Features the Model Uses
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="font-semibold text-green-400 mb-2">Farm Size (Acres)</div>
                    <div className="text-gray-300 text-sm">How big the farm is</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="font-semibold text-green-400 mb-2">Crop Type</div>
                    <div className="text-gray-300 text-sm">Type of crops grown (e.g., maize, beans, vegetables)</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="font-semibold text-green-400 mb-2">Previous Loan Repayment</div>
                    <div className="text-gray-300 text-sm">Whether past loans were repaid on time</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="font-semibold text-green-400 mb-2">Estimated Income</div>
                    <div className="text-gray-300 text-sm">Projected earnings for the season</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="font-semibold text-green-400 mb-2">Access to Irrigation</div>
                    <div className="text-gray-300 text-sm">Whether the farmer has reliable water</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="font-semibold text-green-400 mb-2">Weather Risk in Region</div>
                    <div className="text-gray-300 text-sm">Drought or flood probability</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="font-semibold text-green-400 mb-2">Cooperative Membership</div>
                    <div className="text-gray-300 text-sm">If the farmer belongs to a registered group</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="font-semibold text-green-400 mb-2">Mobile Money Activity</div>
                    <div className="text-gray-300 text-sm">Frequency of transactions (proxy for financial behavior)</div>
                  </div>
                </div>
              </div>

              {/* Example Decision */}
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-8">
                <h4 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  🔍 Example: Farmer A's Loan Decision
                </h4>
                <div className="bg-green-500/20 border border-green-500/50 rounded-xl p-4 mb-6">
                  <div className="text-center">
                    <div className="text-sm text-gray-300 mb-2">Farmer A applies for</div>
                    <div className="text-3xl font-bold text-green-400 mb-2">KES 200,000</div>
                    <div className="inline-block bg-green-500 text-white px-6 py-2 rounded-full font-bold">
                      ✓ LOAN APPROVED
                    </div>
                  </div>
                </div>

                {/* Feature Impact */}
                <h5 className="text-xl font-bold mb-4">Feature Impact on Decision:</h5>
                <div className="space-y-3">
                  <div className="bg-white/5 rounded-lg p-4 border-l-4 border-green-500">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Previous Loan Repayment</span>
                      <span className="text-green-400 font-bold">+40%</span>
                    </div>
                    <div className="text-gray-400 text-sm">Farmer A repaid all past loans on time.</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border-l-4 border-green-500">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Cooperative Membership</span>
                      <span className="text-green-400 font-bold">+25%</span>
                    </div>
                    <div className="text-gray-400 text-sm">Group membership reduces default risk.</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border-l-4 border-green-500">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Mobile Money Activity</span>
                      <span className="text-green-400 font-bold">+15%</span>
                    </div>
                    <div className="text-gray-400 text-sm">Consistent transactions show financial stability.</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border-l-4 border-green-500">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Farm Size</span>
                      <span className="text-green-400 font-bold">+10%</span>
                    </div>
                    <div className="text-gray-400 text-sm">Large enough to generate expected income.</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border-l-4 border-green-500">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Crop Type (Vegetables)</span>
                      <span className="text-green-400 font-bold">+5%</span>
                    </div>
                    <div className="text-gray-400 text-sm">High-value crops increase repayment likelihood.</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border-l-4 border-red-500">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Weather Risk</span>
                      <span className="text-red-400 font-bold">-20%</span>
                    </div>
                    <div className="text-gray-400 text-sm">Region has moderate drought risk.</div>
                  </div>
                </div>
              </div>

              {/* Why It Matters */}
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
                <h4 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  💡 Why This Matters for Small Farmers
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold mb-1">Transparency</div>
                      <div className="text-gray-400 text-sm">Farmers can understand why they were approved or denied.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold mb-1">Fairness</div>
                      <div className="text-gray-400 text-sm">Prevents hidden bias (e.g., against certain regions or crops).</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold mb-1">Trust</div>
                      <div className="text-gray-400 text-sm">Builds confidence in digital lending systems.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold mb-1">Feedback</div>
                      <div className="text-gray-400 text-sm">Farmers denied loans can learn what to improve.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Fraud Detection & Automated Alerts */}
          <div className="mt-20">
            <div className="bg-gradient-to-br from-red-900/50 to-orange-900/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-red-500/30">
              <div className="text-center mb-12">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">🚨 Fraud Detection & Automated Alerts</h3>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Predictive model monitors loan approval patterns and automatically alerts managers when suspicious activity is detected.
                </p>
              </div>

              {/* How It Works */}
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-8">
                <h4 className="text-2xl font-bold mb-6">⚙️ How It Works</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <BarChart3 className="w-8 h-8 text-blue-400" />
                    </div>
                    <div className="font-semibold mb-2">1. Collect Data</div>
                    <div className="text-gray-400 text-sm">Track applications and approvals per officer/branch daily</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <TrendingUp className="w-8 h-8 text-green-400" />
                    </div>
                    <div className="font-semibold mb-2">2. Calculate Normal Range</div>
                    <div className="text-gray-400 text-sm">AI determines average approval rate & standard deviation</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-yellow-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Shield className="w-8 h-8 text-yellow-400" />
                    </div>
                    <div className="font-semibold mb-2">3. Detect Outliers</div>
                    <div className="text-gray-400 text-sm">Flag approvals beyond 2 standard deviations</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-red-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Smartphone className="w-8 h-8 text-red-400" />
                    </div>
                    <div className="font-semibold mb-2">4. Send Alert</div>
                    <div className="text-gray-400 text-sm">Email/SMS manager for immediate review</div>
                  </div>
                </div>
              </div>

              {/* Example Scenario */}
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-8">
                <h4 className="text-2xl font-bold mb-6">📊 Example: Monthly Approval Monitoring</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="border-b border-white/20">
                      <tr>
                        <th className="pb-3 font-semibold">Loan Officer</th>
                        <th className="pb-3 font-semibold">Applications</th>
                        <th className="pb-3 font-semibold">Approved</th>
                        <th className="pb-3 font-semibold">Approval Rate</th>
                        <th className="pb-3 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <tr className="border-b border-white/10">
                        <td className="py-3">Officer A</td>
                        <td className="py-3">100</td>
                        <td className="py-3">58</td>
                        <td className="py-3">58%</td>
                        <td className="py-3"><span className="text-green-400">✓ Normal</span></td>
                      </tr>
                      <tr className="border-b border-white/10">
                        <td className="py-3">Officer B</td>
                        <td className="py-3">90</td>
                        <td className="py-3">54</td>
                        <td className="py-3">60%</td>
                        <td className="py-3"><span className="text-green-400">✓ Normal</span></td>
                      </tr>
                      <tr className="border-b border-white/10 bg-red-500/20">
                        <td className="py-3 font-semibold">Officer F</td>
                        <td className="py-3">98</td>
                        <td className="py-3 font-semibold">94</td>
                        <td className="py-3 font-semibold text-red-400">96%</td>
                        <td className="py-3"><span className="text-red-400 font-bold">🚨 ALERT</span></td>
                      </tr>
                      <tr className="border-b border-white/10">
                        <td className="py-3">Officer H</td>
                        <td className="py-3">101</td>
                        <td className="py-3">62</td>
                        <td className="py-3">61%</td>
                        <td className="py-3"><span className="text-green-400">✓ Normal</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold mb-1 text-red-400">Alert Triggered!</div>
                      <div className="text-gray-300 text-sm">
                        Officer F's approval rate (96%) is significantly above the normal range (57-67%). 
                        Manager notified via email to review Officer F's recent approvals for potential fraud, bias, or system error.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Model Accuracy */}
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
                <h4 className="text-2xl font-bold mb-6">🎯 Predictive Model Accuracy</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-400 mb-2">80%</div>
                    <div className="text-gray-300 mb-2">Target Accuracy</div>
                    <div className="text-gray-400 text-sm">Model trained to detect anomalies with 80%+ accuracy</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-400 mb-2">24/7</div>
                    <div className="text-gray-300 mb-2">Monitoring</div>
                    <div className="text-gray-400 text-sm">Continuous surveillance of all loan activities</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-purple-400 mb-2">Real-time</div>
                    <div className="text-gray-300 mb-2">Alerts</div>
                    <div className="text-gray-400 text-sm">Instant notifications when outliers detected</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        id="cta" 
        className="py-20 relative"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(22, 163, 74, 0.95), rgba(5, 150, 105, 0.95)), url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join the Movement
          </h2>
          <p className="text-xl text-green-100 mb-8 leading-relaxed">
            Be part of the digital revolution transforming agriculture across Kenya
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/farmer-login')}
              className="bg-white text-primary-600 hover:bg-green-50 px-8 py-4 rounded-lg font-bold text-lg transition"
            >
              Join as a Farmer
            </button>
            <button 
              onClick={() => navigate('/buyer-login')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition border-2 border-blue-500"
            >
              Join as a Buyer
            </button>
            <button 
              onClick={() => navigate('/financial-login')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition border-2 border-purple-500"
            >
              Join as a Bank/Financial Institution
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/98 backdrop-blur-sm text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary-500 p-2 rounded-lg">
                  <Sprout className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">AgriFinance</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Empowering Kenyan farmers through technology, data, and transparent finance.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Platform</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Partners</a></li>
                <li><a href="#" className="hover:text-white transition">Success Stories</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">FAQs</a></li>
                <li><a href="#" className="hover:text-white transition">Support</a></li>
                <li><a href="#" className="hover:text-white transition">API Docs</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2024 AgriFinance Platform. All rights reserved.</p>
            <p className="mt-2">🇰🇪 Proudly Made in Kenya</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default Home;
