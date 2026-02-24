import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sprout, Shield, TrendingUp, BarChart3, CheckCircle, ArrowRight,
  Users, Target, DollarSign, LineChart, MapPin, Smartphone, Leaf,
  Award, Globe, Lock, Zap, FileText, Eye, Clock
} from 'lucide-react';
import farmerService from '../services/farmerService';

function PartnerPage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalFarmers: 0,
    verifiedFarmers: 0,
    loading: true
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await farmerService.getFarmerStats();
        setStats({
          totalFarmers: response.data.totalFarmers || 0,
          verifiedFarmers: response.data.verifiedFarmers || 0,
          loading: false
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
        setStats(prev => ({ ...prev, loading: false }));
      }
    };
    fetchStats();
  }, []);

  const benefits = [
    {
      icon: Shield,
      title: 'Credit Risk Reduction',
      description: 'Access verified farmer data — including land size, yield history, and crop performance — for accurate loan scoring.',
      color: 'text-green-600'
    },
    {
      icon: Zap,
      title: 'Automated Loan Evaluation',
      description: 'AI-driven financial risk models instantly assess farmer creditworthiness based on produce, market trends, and regional data.',
      color: 'text-blue-600'
    },
    {
      icon: Eye,
      title: 'Transparency & Monitoring',
      description: 'Track disbursed loans, repayment behavior, and farm productivity through satellite and IoT-integrated dashboards.',
      color: 'text-purple-600'
    },
    {
      icon: Target,
      title: 'Scalable Partnerships',
      description: 'Seamlessly integrate your lending systems via APIs and expand into untapped rural regions.',
      color: 'text-amber-600'
    },
    {
      icon: Globe,
      title: 'Impact & ESG Alignment',
      description: 'Support financial inclusion and climate-smart agriculture initiatives aligned with UN SDGs.',
      color: 'text-teal-600'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Register as Financial Partner',
      description: 'Get API or dashboard access to our platform'
    },
    {
      number: '02',
      title: 'Set Lending Criteria',
      description: 'Define minimum farm size, crop type, or credit history'
    },
    {
      number: '03',
      title: 'Receive AI-Generated Applicants',
      description: 'Get qualified loan applicants matching your criteria'
    },
    {
      number: '04',
      title: 'Approve & Monitor',
      description: 'Manage loans through your Admin Dashboard'
    }
  ];

  const features = [
    {
      feature: 'AI Credit Scoring',
      description: 'Data-driven credit models',
      benefit: 'Reduce default risk'
    },
    {
      feature: 'Verified Farmer Profiles',
      description: 'Geo-tagged and cooperative-backed data',
      benefit: 'Lend confidently'
    },
    {
      feature: 'Real-time Monitoring',
      description: 'AI + satellite tracking',
      benefit: 'Transparent operations'
    },
    {
      feature: 'Market Linkages',
      description: 'Farmers connected to buyers',
      benefit: 'Assured income flow'
    },
    {
      feature: 'Data API Access',
      description: 'Integrate with your systems',
      benefit: 'Seamless lending workflows'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <div className="bg-primary-500 p-2 rounded-lg">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">AgriFinance</span>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/')}
                className="text-gray-700 hover:text-primary-600 font-medium transition"
              >
                Home
              </button>
              <button 
                onClick={() => navigate('/login')}
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-semibold transition"
              >
                Partner Login
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="relative text-white py-20"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(30, 58, 138, 0.9), rgba(29, 78, 216, 0.85), rgba(67, 56, 202, 0.9)), url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Award className="w-5 h-5 text-yellow-300" />
              <span className="text-sm font-medium">Financial Partnership Program</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Empowering Financial Institutions to Lend Smarter, Faster, and Fairer
            </h1>
            
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Partner with us to unlock data-driven agricultural financing that reduces risk and expands rural inclusion across Kenya.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.open('mailto:partnerships@agrifinance.co.ke?subject=Partnership Inquiry', '_blank')}
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-bold text-lg transition flex items-center justify-center gap-2"
              >
                Become a Partner
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg transition border-2 border-white/30"
              >
                View Partnership Model
              </button>
            </div>

            {/* Live Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">
                  {stats.loading ? '...' : stats.totalFarmers.toLocaleString()}
                </div>
                <div className="text-blue-200 text-sm">Registered Farmers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">98%</div>
                <div className="text-blue-200 text-sm">Repayment Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">
                  {stats.loading ? '...' : stats.verifiedFarmers.toLocaleString()}
                </div>
                <div className="text-blue-200 text-sm">Verified Profiles</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner With Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Partner With Us</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Unlock the power of data-driven agricultural financing with proven impact and business value
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-8 hover:shadow-lg transition">
                <div className={`${benefit.color} mb-4`}>
                  <benefit.icon className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple, seamless integration in 4 steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Dashboard Snapshot */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Data Dashboard Snapshot</h2>
            <p className="text-xl text-gray-300">Real-time insights at your fingertips</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BarChart3, title: 'Credit Scores', value: '300-850', color: 'bg-green-500' },
              { icon: LineChart, title: 'Yield Prediction', value: '95% Accuracy', color: 'bg-blue-500' },
              { icon: TrendingUp, title: 'Repayment Analytics', value: 'Real-time', color: 'bg-purple-500' },
              { icon: MapPin, title: 'Regional Data', value: '47 Counties', color: 'bg-amber-500' }
            ].map((item, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className={`${item.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-2xl font-bold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Table */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Benefits for Financial Institutions</h2>
            <p className="text-xl text-gray-600">Comprehensive features designed for your success</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Feature</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Description</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Benefit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {features.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="font-semibold text-gray-900">{item.feature}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{item.description}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        {item.benefit}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Partner Testimonials</h2>
            <p className="text-xl text-gray-600">Hear from our trusted financial partners</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Award key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-lg text-gray-700 mb-6 italic">
                "Through this platform, we've expanded our agricultural loan portfolio by 40% while minimizing defaults. The AI credit scoring is a game-changer."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">AgriBank Kenya</div>
                  <div className="text-sm text-gray-600">Financial Partner</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Award key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-lg text-gray-700 mb-6 italic">
                "The verified farmer profiles and real-time monitoring give us confidence to lend in rural areas we previously couldn't reach."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Kenyan SACCO Alliance</div>
                  <div className="text-sm text-gray-600">Cooperative Partner</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Join Kenya's Next Generation of Agricultural Finance Innovators
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Start a partnership today — gain verified insights, reduce loan defaults, and drive rural transformation.
          </p>
          <button 
            onClick={() => window.open('mailto:partnerships@agrifinance.co.ke?subject=Partnership Inquiry&body=Hello AgriFinance Team,%0D%0A%0D%0AI am interested in exploring a partnership opportunity.%0D%0A%0D%0AOrganization Name: %0D%0AContact Person: %0D%0AEmail: %0D%0APhone: %0D%0APartnership Interest: [SACCO/Bank/Investor/Agri-tech]%0D%0A%0D%0APlease share more details.', '_blank')}
            className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-5 rounded-lg font-bold text-xl transition inline-flex items-center gap-3 shadow-xl"
          >
            Partner With Us
            <ArrowRight className="w-6 h-6" />
          </button>
          
          <div className="mt-8 text-blue-100">
            <p className="text-sm">Or email us directly at: <strong className="text-white">partnerships@agrifinance.co.ke</strong></p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-primary-500 p-2 rounded-lg">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">AgriFinance</span>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Empowering Kenyan farmers through technology, data, and transparent finance.
          </p>
          <p className="text-gray-500 text-xs">© 2024 AgriFinance Platform. All rights reserved. 🇰🇪</p>
        </div>
      </footer>
    </div>
  );
}

export default PartnerPage;
