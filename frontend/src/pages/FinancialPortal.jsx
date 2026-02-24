import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, Home, Users, FileText, TrendingUp, Settings,
  Bell, LogOut, Search, Filter, MapPin, Star, AlertTriangle,
  CheckCircle, Shield, Clock, DollarSign, Eye, Phone,
  Mail, Download, MessageSquare, BarChart3, Award,
  ChevronRight, CreditCard, Calendar, Activity, Cloud,
  Zap, Target, PieChart, AlertCircle, ThumbsUp, ThumbsDown
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart as RPieChart, Pie, Cell, LineChart, Line, CartesianGrid } from 'recharts';

function FinancialPortal() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(7);

  // Sample institution data
  const institutionData = {
    name: 'Kenya Agricultural Bank',
    id: 'FIN-2024-001',
    verified: true,
    type: 'Commercial Bank',
    memberSince: '2024-01-01',
    totalLoans: 'KES 45M',
    activeLoans: 78
  };

  const quickStats = [
    { label: 'Total Disbursed', value: 'KES 45M', icon: DollarSign, color: 'bg-green-500', change: '+12%' },
    { label: 'Active Loans', value: '78', icon: FileText, color: 'bg-blue-500', change: '+8' },
    { label: 'Repayment Rate', value: '94.5%', icon: TrendingUp, color: 'bg-purple-500', change: '+2.3%' },
    { label: 'Fraud Alerts', value: '3', icon: AlertTriangle, color: 'bg-red-500', change: '-5' }
  ];

  const navigationTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'farmers', label: 'Farmer Portfolio', icon: Users },
    { id: 'loans', label: 'Loan Requests', icon: FileText },
    { id: 'smart-analysis', label: 'Smart Loan Analysis', icon: Target },
    { id: 'credit', label: 'Credit Scoring', icon: Award },
    { id: 'explainability', label: 'Assister Explainability', icon: Zap },
    { id: 'analytics', label: 'Regional Analytics', icon: BarChart3 },
    { id: 'fraud', label: 'Fraud Detection', icon: Shield },
    { id: 'transactions', label: 'Transactions', icon: CreditCard },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  // Sample farmer data
  const farmers = [
    { 
      id: 'FRM-001', 
      name: 'John Kamau', 
      location: 'Nakuru',
      landSize: '5 acres',
      crops: 'Maize, Beans',
      creditScore: 850,
      verified: true,
      activeLoans: 1,
      repaymentRate: 100,
      totalBorrowed: 'KES 150,000',
      lastHarvest: '2024-09-15'
    },
    { 
      id: 'FRM-002', 
      name: 'Mary Wanjiku', 
      location: 'Kiambu',
      landSize: '3 acres',
      crops: 'Tomatoes, Kale',
      creditScore: 780,
      verified: true,
      activeLoans: 0,
      repaymentRate: 95,
      totalBorrowed: 'KES 80,000',
      lastHarvest: '2024-10-01'
    },
    { 
      id: 'FRM-003', 
      name: 'Peter Omondi', 
      location: 'Meru',
      landSize: '8 acres',
      crops: 'Coffee, Tea',
      creditScore: 920,
      verified: true,
      activeLoans: 2,
      repaymentRate: 100,
      totalBorrowed: 'KES 300,000',
      lastHarvest: '2024-08-20'
    }
  ];

  const loanRequests = [
    { 
      id: 'LN-001', 
      farmer: 'Sarah Njeri', 
      farmerId: 'FRM-004',
      amount: 'KES 100,000',
      purpose: 'Seeds & Fertilizer',
      duration: '6 months',
      creditScore: 820,
      status: 'Pending',
      aiRecommendation: 'Approve',
      riskLevel: 'Low',
      submittedDate: '2024-10-28',
      landSize: '4 acres',
      location: 'Murang\'a'
    },
    { 
      id: 'LN-002', 
      farmer: 'David Kiprop', 
      farmerId: 'FRM-005',
      amount: 'KES 50,000',
      purpose: 'Irrigation Equipment',
      duration: '4 months',
      creditScore: 750,
      status: 'Under Review',
      aiRecommendation: 'Review',
      riskLevel: 'Medium',
      submittedDate: '2024-10-27',
      landSize: '2.5 acres',
      location: 'Nyandarua'
    },
    { 
      id: 'LN-003', 
      farmer: 'Grace Muthoni', 
      farmerId: 'FRM-006',
      amount: 'KES 200,000',
      purpose: 'Greenhouse Construction',
      duration: '12 months',
      creditScore: 880,
      status: 'Pending',
      aiRecommendation: 'Approve',
      riskLevel: 'Low',
      submittedDate: '2024-10-29',
      landSize: '6 acres',
      location: 'Nyeri'
    }
  ];

  const fraudAlerts = [
    { id: 1, type: 'Duplicate Application', farmer: 'Unknown User', severity: 'High', date: '2024-10-29', status: 'Investigating' },
    { id: 2, type: 'Suspicious Location', farmer: 'James Waweru', severity: 'Medium', date: '2024-10-28', status: 'Resolved' },
    { id: 3, type: 'Document Mismatch', farmer: 'Alice Wambui', severity: 'High', date: '2024-10-27', status: 'Pending Review' }
  ];

  const regionalData = [
    { region: 'Nakuru', farmers: 145, avgYield: '8.5 tons/acre', rainfall: '850mm', loanDefault: '4.2%' },
    { region: 'Kiambu', farmers: 203, avgYield: '7.2 tons/acre', rainfall: '920mm', loanDefault: '5.8%' },
    { region: 'Meru', farmers: 178, avgYield: '9.1 tons/acre', rainfall: '1100mm', loanDefault: '3.1%' },
    { region: 'Murang\'a', farmers: 167, avgYield: '7.8 tons/acre', rainfall: '980mm', loanDefault: '4.5%' }
  ];

  // Explainability data for AI decisions
  const aiExplanations = [
    {
      farmerId: 'FRM-001',
      farmerName: 'John Kamau',
      creditScore: 850,
      decision: 'Approved',
      confidence: 94,
      date: '2024-10-25',
      factors: [
        { name: 'Yield per Acre', impact: 12, positive: true, value: '8.5 tons/acre', description: 'High productivity - consistently above regional average' },
        { name: 'Repayment History', impact: 15, positive: true, value: '100%', description: 'Perfect repayment record on all previous loans' },
        { name: 'Market Stability', impact: 8, positive: true, value: 'Stable', description: 'Maize prices stable with steady demand' },
        { name: 'Rainfall Risk', impact: -3, positive: false, value: '850mm', description: 'Slightly below optimal rainfall levels' },
        { name: 'Land Ownership', impact: 10, positive: true, value: 'Verified', description: 'Title deed verified through eCitizen' },
        { name: 'Cooperative Member', impact: 6, positive: true, value: 'Yes', description: 'Active member of local SACCO' }
      ]
    },
    {
      farmerId: 'FRM-004',
      farmerName: 'Sarah Njeri',
      creditScore: 820,
      decision: 'Approved',
      confidence: 89,
      date: '2024-10-28',
      factors: [
        { name: 'Yield per Acre', impact: 10, positive: true, value: '7.8 tons/acre', description: 'Good productivity levels maintained' },
        { name: 'Repayment History', impact: 12, positive: true, value: '95%', description: 'Strong repayment track record' },
        { name: 'Market Stability', impact: 7, positive: true, value: 'Stable', description: 'Diversified crops reduce market risk' },
        { name: 'Rainfall Risk', impact: 5, positive: true, value: '980mm', description: 'Optimal rainfall for region' },
        { name: 'Land Ownership', impact: 8, positive: true, value: 'Verified', description: 'GPS coordinates match land records' },
        { name: 'Farm Age', impact: -2, positive: false, value: '2 years', description: 'Relatively new farm operation' }
      ]
    },
    {
      farmerId: 'FRM-005',
      farmerName: 'David Kiprop',
      creditScore: 750,
      decision: 'Review Needed',
      confidence: 72,
      date: '2024-10-27',
      factors: [
        { name: 'Yield per Acre', impact: 6, positive: true, value: '6.2 tons/acre', description: 'Below regional average productivity' },
        { name: 'Repayment History', impact: 8, positive: true, value: '88%', description: 'Generally reliable with some delays' },
        { name: 'Market Stability', impact: 4, positive: true, value: 'Moderate', description: 'Market for potatoes fluctuates seasonally' },
        { name: 'Rainfall Risk', impact: -8, positive: false, value: '650mm', description: 'Significant drought risk in Nyandarua' },
        { name: 'Land Ownership', impact: 7, positive: true, value: 'Verified', description: 'Clear ownership documents' },
        { name: 'Insurance Coverage', impact: -4, positive: false, value: 'None', description: 'No crop insurance to mitigate climate risk' }
      ]
    }
  ];

  // Smart Loan Analysis Data
  const smartLoanAnalyses = [
    {
      loanId: 'LN-001',
      farmer: 'Sarah Njeri',
      farmerId: 'FRM-004',
      requestedAmount: 100000,
      location: 'Murang\'a',
      farmSize: '4 acres',
      cropType: 'Maize & Beans',
      proposedCrop: 'Maize & Beans',
      aiDecision: 'Approved',
      riskLevel: 'Low',
      confidence: 91,
      analysis: {
        estimatedIncome: 280000,
        loanToIncomeRatio: 0.36,
        repaymentProbability: 91,
        weatherRisk: 'Low',
        marketTrend: '+14%',
        collateralVerified: true,
        irrigationAvailable: false,
        soilQuality: 'Good',
        rainfallPrediction: '85% normal',
        harvestDate: '2025-03-15',
        breakdownFactors: [
          { factor: 'Farm Size', value: '4 acres', impact: 'Adequate for crop mix', positive: true },
          { factor: 'Crop Market Value', value: 'KSh 80/kg', impact: '+14% price trend over 6 months', positive: true },
          { factor: 'Estimated Post-Yield Income', value: 'KSh 280,000', impact: 'Strong income vs loan ratio (2.8:1)', positive: true },
          { factor: 'Weather Forecast', value: '850mm rainfall', impact: '85% normal precipitation expected', positive: true },
          { factor: 'Collateral', value: '2-acre titled land', impact: 'Verified ownership', positive: true },
          { factor: 'Irrigation', value: 'No', impact: 'Depends on rainfall', positive: false }
        ],
        cropRecommendation: {
          recommended: 'Maize & Beans (Current)',
          alternatives: [
            { crop: 'Sorghum', profitability: 'Higher drought resistance', reason: 'Better backup if rainfall drops' },
            { crop: 'Green Grams', profitability: 'Fast maturity (60-90 days)', reason: 'Quick returns, less weather risk' }
          ]
        }
      }
    },
    {
      loanId: 'LN-002',
      farmer: 'David Kiprop',
      farmerId: 'FRM-005',
      requestedAmount: 50000,
      location: 'Nyandarua',
      farmSize: '2.5 acres',
      cropType: 'Irish Potatoes',
      proposedCrop: 'Irish Potatoes',
      aiDecision: 'Hold for Review',
      riskLevel: 'Medium',
      confidence: 68,
      analysis: {
        estimatedIncome: 120000,
        loanToIncomeRatio: 0.42,
        repaymentProbability: 68,
        weatherRisk: 'High',
        marketTrend: '-8%',
        collateralVerified: true,
        irrigationAvailable: false,
        soilQuality: 'Fair',
        rainfallPrediction: '58% below normal',
        harvestDate: '2025-02-20',
        breakdownFactors: [
          { factor: 'Farm Size', value: '2.5 acres', impact: 'Small but manageable', positive: true },
          { factor: 'Crop Market Value', value: 'KSh 60/kg', impact: '-8% decline due to oversupply', positive: false },
          { factor: 'Estimated Post-Yield Income', value: 'KSh 120,000', impact: 'Tight margin vs loan (2.4:1)', positive: false },
          { factor: 'Weather Forecast', value: '650mm rainfall', impact: '42% drought risk detected', positive: false },
          { factor: 'Collateral', value: '1.5-acre land', impact: 'Verified but lower value', positive: true },
          { factor: 'Crop Insurance', value: 'No', impact: 'No protection against climate loss', positive: false }
        ],
        cropRecommendation: {
          recommended: 'Switch to Drought-Resistant Crops',
          alternatives: [
            { crop: 'Sorghum', profitability: 'High', reason: '40% better drought tolerance, stable market' },
            { crop: 'Millet', profitability: 'Medium-High', reason: 'Low water needs, growing export demand' },
            { crop: 'Cassava', profitability: 'Medium', reason: 'Very drought-resistant, longer maturity' }
          ]
        }
      }
    },
    {
      loanId: 'LN-003',
      farmer: 'Grace Muthoni',
      farmerId: 'FRM-006',
      requestedAmount: 200000,
      location: 'Nyeri',
      farmSize: '6 acres',
      cropType: 'Tomatoes & Cabbage',
      proposedCrop: 'Greenhouse Tomatoes',
      aiDecision: 'Approved',
      riskLevel: 'Low',
      confidence: 94,
      analysis: {
        estimatedIncome: 520000,
        loanToIncomeRatio: 0.38,
        repaymentProbability: 94,
        weatherRisk: 'Low',
        marketTrend: '+22%',
        collateralVerified: true,
        irrigationAvailable: true,
        soilQuality: 'Excellent',
        rainfallPrediction: '92% normal',
        harvestDate: '2025-04-10',
        breakdownFactors: [
          { factor: 'Farm Size', value: '6 acres', impact: 'Large productive area', positive: true },
          { factor: 'Crop Market Value', value: 'KSh 120/kg', impact: '+22% price surge (greenhouse tomatoes)', positive: true },
          { factor: 'Estimated Post-Yield Income', value: 'KSh 520,000', impact: 'Excellent income vs loan (2.6:1)', positive: true },
          { factor: 'Weather Forecast', value: '1100mm rainfall', impact: 'Optimal conditions', positive: true },
          { factor: 'Collateral', value: '4-acre titled land', impact: 'High-value verified asset', positive: true },
          { factor: 'Irrigation System', value: 'Yes - Drip', impact: 'Weather-independent production', positive: true },
          { factor: 'Cooperative Member', value: 'Yes', impact: 'Group guarantee & market access', positive: true }
        ],
        cropRecommendation: {
          recommended: 'Greenhouse Tomatoes (Current)',
          alternatives: [
            { crop: 'Bell Peppers', profitability: 'Very High', reason: 'Premium export market, +35% price' },
            { crop: 'Strawberries', profitability: 'High', reason: 'Growing local demand, 3x returns' }
          ]
        }
      }
    }
  ];

  // Dashboard Section
  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full mb-4">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-semibold">Verified Institution</span>
            </div>
            <h2 className="text-4xl font-bold mb-2">Welcome, {institutionData.name}</h2>
            <p className="text-green-100">Empowering farmers since {new Date(institutionData.memberSince).getFullYear()}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-green-100 mb-1">Institution ID</div>
            <div className="text-2xl font-bold">{institutionData.id}</div>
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
              <div className={`text-sm font-semibold ${
                stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Loan Requests Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">Recent Loan Requests</h3>
            <button 
              onClick={() => setActiveTab('loans')}
              className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {loanRequests.slice(0, 3).map((loan) => (
              <div key={loan.id} className="flex items-center justify-between p-4 border rounded-lg hover:border-blue-500 transition">
                <div>
                  <div className="font-semibold text-gray-900">{loan.farmer}</div>
                  <div className="text-sm text-gray-600">{loan.amount} • {loan.purpose}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-1 rounded ${
                      loan.riskLevel === 'Low' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {loan.riskLevel} Risk
                    </span>
                    <span className="text-xs text-gray-600">Score: {loan.creditScore}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded transition">
                    <ThumbsUp className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded transition">
                    <ThumbsDown className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fraud Alerts */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">Fraud Alerts</h3>
            <button 
              onClick={() => setActiveTab('fraud')}
              className="text-red-600 hover:text-red-700 text-sm font-semibold flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {fraudAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <div>
                    <div className="font-semibold text-gray-900">{alert.type}</div>
                    <div className="text-sm text-gray-600">{alert.farmer} • {alert.date}</div>
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded font-semibold ${
                  alert.severity === 'High' ? 'bg-red-600 text-white' : 'bg-amber-500 text-white'
                }`}>
                  {alert.severity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Farmer Portfolio Section
  const renderFarmers = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Verified Farmers</h2>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search farmers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
            <Filter className="w-5 h-5" />
            Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {farmers.map((farmer) => (
          <div key={farmer.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-4 rounded-xl">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-gray-900">{farmer.name}</h3>
                    {farmer.verified && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <div className="text-sm text-gray-600 mb-2">ID: {farmer.id}</div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span>{farmer.location}</span>
                    </div>
                    <div>Land: {farmer.landSize}</div>
                    <div>Crops: {farmer.crops}</div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600 mb-1">Credit Score</div>
                <div className={`text-3xl font-bold ${
                  farmer.creditScore >= 800 ? 'text-green-600' : 
                  farmer.creditScore >= 700 ? 'text-blue-600' : 'text-amber-600'
                }`}>
                  {farmer.creditScore}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 pt-4 border-t">
              <div>
                <div className="text-sm text-gray-600">Active Loans</div>
                <div className="text-lg font-bold text-gray-900">{farmer.activeLoans}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Repayment Rate</div>
                <div className="text-lg font-bold text-green-600">{farmer.repaymentRate}%</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Total Borrowed</div>
                <div className="text-lg font-bold text-gray-900">{farmer.totalBorrowed}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Last Harvest</div>
                <div className="text-lg font-bold text-gray-900">{new Date(farmer.lastHarvest).toLocaleDateString()}</div>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-semibold">
                View Full Profile
              </button>
              <button className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition text-sm font-semibold">
                Contact Farmer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Loan Requests Section
  const renderLoans = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Loan Applications</h2>
        <div className="flex gap-2">
          {['All', 'Pending', 'Under Review', 'Approved', 'Rejected'].map((status, index) => (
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
        {loanRequests.map((loan) => (
          <div key={loan.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{loan.farmer}</h3>
                  <span className={`text-xs px-2 py-1 rounded font-semibold ${
                    loan.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {loan.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600 mb-3">
                  ID: {loan.farmerId} • {loan.location} • {loan.landSize}
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-gray-600">Amount Requested</div>
                    <div className="font-bold text-gray-900">{loan.amount}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Purpose</div>
                    <div className="font-bold text-gray-900">{loan.purpose}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Duration</div>
                    <div className="font-bold text-gray-900">{loan.duration}</div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600 mb-1">Credit Score</div>
                <div className={`text-3xl font-bold mb-2 ${
                  loan.creditScore >= 800 ? 'text-green-600' : 
                  loan.creditScore >= 700 ? 'text-blue-600' : 'text-amber-600'
                }`}>
                  {loan.creditScore}
                </div>
                <div className={`text-xs px-2 py-1 rounded ${
                  loan.riskLevel === 'Low' ? 'bg-green-100 text-green-700' : 
                  loan.riskLevel === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                }`}>
                  {loan.riskLevel} Risk
                </div>
              </div>
            </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-gray-900">Assister Recommendation</span>
              </div>
              <div className="text-sm text-gray-700">
                Based on credit history, yield data, and regional analytics, we recommend: 
                <span className={`font-bold ml-1 ${
                  loan.aiRecommendation === 'Approve' ? 'text-green-600' : 'text-amber-600'
                }`}>
                  {loan.aiRecommendation}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Submitted: {loan.submittedDate}</span>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium">
                  <Eye className="w-4 h-4 inline mr-1" />
                  View Details
                </button>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium">
                  Reject
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-medium">
                  Approve
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // AI Explainability Section
  const renderExplainability = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">AgriFin AI Assister Explainability</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          <Download className="w-4 h-4" />
          Export All Reports
        </button>
      </div>

      {/* Explainability Overview */}
      <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-10 h-10" />
          <div>
            <h3 className="text-2xl font-bold">AgriFin AI Assister (XAI)</h3>
            <p className="text-purple-100">Transparent decision-making for every loan assessment</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <CheckCircle className="w-6 h-6 mb-2" />
            <div className="font-semibold">SHAP Analysis</div>
            <div className="text-sm text-purple-100">Feature importance</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Eye className="w-6 h-6 mb-2" />
            <div className="font-semibold">Factor Breakdown</div>
            <div className="text-sm text-purple-100">Individual impacts</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Shield className="w-6 h-6 mb-2" />
            <div className="font-semibold">Audit Trail</div>
            <div className="text-sm text-purple-100">Immutable logs</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Download className="w-6 h-6 mb-2" />
            <div className="font-semibold">PDF Reports</div>
            <div className="text-sm text-purple-100">Shareable format</div>
          </div>
        </div>
      </div>

      {/* Individual AI Explanations */}
      <div className="space-y-4">
        {aiExplanations.map((explanation, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 border-b">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{explanation.farmerName}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      explanation.decision === 'Approved' ? 'bg-green-100 text-green-700' :
                      explanation.decision === 'Review Needed' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {explanation.decision}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">ID: {explanation.farmerId} • Assessed: {explanation.date}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 mb-1">Credit Score</div>
                  <div className={`text-4xl font-bold ${
                    explanation.creditScore >= 800 ? 'text-green-600' : 
                    explanation.creditScore >= 700 ? 'text-blue-600' : 'text-amber-600'
                  }`}>
                    {explanation.creditScore}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">Confidence: {explanation.confidence}%</div>
                </div>
              </div>
            </div>

            {/* Factor Analysis */}
            <div className="p-6">
              <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-600" />
                Decision Factor Breakdown
              </h4>
              <div className="space-y-4">
                {explanation.factors.map((factor, factorIndex) => (
                  <div key={factorIndex} className="border rounded-lg p-4 hover:border-blue-500 transition">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-900">{factor.name}</span>
                          <span className={`text-xs px-2 py-1 rounded font-semibold ${
                            factor.positive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {factor.positive ? '+' : ''}{factor.impact}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 mb-2">{factor.description}</div>
                        <div className="text-sm">
                          <span className="text-gray-500">Value: </span>
                          <span className="font-semibold text-gray-900">{factor.value}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Visual Impact Bar */}
                    <div className="relative">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${
                            factor.positive ? 'bg-green-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.abs(factor.impact) * 5}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <div className="font-semibold text-gray-900">Assister Recommendation Summary</div>
                    <div className="text-sm text-gray-700">
                      {explanation.decision === 'Approved' ? (
                        <>The model recommends approval based on strong positive indicators including {explanation.factors.filter(f => f.positive).slice(0, 2).map(f => f.name.toLowerCase()).join(' and ')}. Risk factors are minimal and manageable.</>
                      ) : (
                        <>Additional review recommended due to concerns around {explanation.factors.filter(f => !f.positive).map(f => f.name.toLowerCase()).join(' and ')}. Consider requesting additional documentation or offering a smaller initial loan amount.</>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-4">
                <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium">
                  <Eye className="w-4 h-4 inline mr-1" />
                  View Full Profile
                </button>
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
                  <Download className="w-4 h-4 inline mr-1" />
                  Download Explanation Report
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Model Information */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">About AgriFin AI Assister</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-sm text-gray-600 mb-1">Model Type</div>
            <div className="font-semibold text-gray-900">Random Forest Classifier</div>
            <div className="text-sm text-gray-600 mt-1">Ensemble learning method</div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Training Data</div>
            <div className="font-semibold text-gray-900">15,000+ Farmer Records</div>
            <div className="text-sm text-gray-600 mt-1">Last updated: Oct 2024</div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Accuracy</div>
            <div className="font-semibold text-green-600">94.5%</div>
            <div className="text-sm text-gray-600 mt-1">Validated on test set</div>
          </div>
        </div>
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <div className="text-sm text-gray-700">
            <strong>Explainability Method:</strong> SHAP (SHapley Additive exPlanations) - assigns each feature an importance value for a particular prediction, ensuring fair and transparent credit assessments.
          </div>
        </div>
      </div>
    </div>
  );

  // Credit Scoring Section
  const renderCreditScoring = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">AI Credit Risk Assessment</h2>

      <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Award className="w-10 h-10" />
          <h3 className="text-2xl font-bold">AgriFin AI Assister Credit Scoring</h3>
        </div>
        <p className="text-blue-100 mb-4">
          Our machine learning model analyzes multiple data points to provide accurate credit assessments:
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Activity className="w-6 h-6 mb-2" />
            <div className="font-semibold">Yield History</div>
            <div className="text-sm text-blue-100">Farm productivity</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <TrendingUp className="w-6 h-6 mb-2" />
            <div className="font-semibold">Repayment Rate</div>
            <div className="text-sm text-blue-100">Past loan history</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Cloud className="w-6 h-6 mb-2" />
            <div className="font-semibold">Weather Data</div>
            <div className="text-sm text-blue-100">Regional climate</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Target className="w-6 h-6 mb-2" />
            <div className="font-semibold">Market Trends</div>
            <div className="text-sm text-blue-100">Crop pricing</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Score Distribution</h3>
        <div className="space-y-4">
          {[
            { range: '800-1000', label: 'Excellent', count: 45, color: 'bg-green-500', percentage: 32 },
            { range: '700-799', label: 'Good', count: 67, color: 'bg-blue-500', percentage: 48 },
            { range: '600-699', label: 'Fair', count: 23, color: 'bg-amber-500', percentage: 16 },
            { range: '500-599', label: 'Poor', count: 5, color: 'bg-red-500', percentage: 4 }
          ].map((score, index) => (
            <div key={index}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-semibold text-gray-700">{score.range} - {score.label}</span>
                <span className="text-gray-600">{score.count} farmers ({score.percentage}%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`${score.color} h-3 rounded-full transition-all duration-500`}
                  style={{ width: `${score.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Regional Analytics Section
  const renderAnalytics = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Regional Analytics & Insights</h2>

      {/* Weather & crop prediction logic callout */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-2">
          <Cloud className="w-6 h-6 text-blue-600" />
          <div className="font-semibold text-gray-900">Weather & Crop Prediction</div>
        </div>
        <div className="text-sm text-gray-800">
          Upcoming drought risk: 42% — maize yields likely to drop 20% in Nyandarua. Suggest switching to sorghum or millet for better resilience and profitability.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {regionalData.map((region, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">{region.region}</h3>
              </div>
              <div className="text-2xl font-bold text-blue-600">{region.farmers}</div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Avg Yield</span>
                <span className="font-bold text-gray-900">{region.avgYield}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Rainfall</span>
                <span className="font-bold text-gray-900">{region.rainfall}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Loan Default Rate</span>
                <span className={`font-bold ${
                  parseFloat(region.loanDefault) < 5 ? 'text-green-600' : 'text-amber-600'
                }`}>
                  {region.loanDefault}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Fraud Detection Section
  const renderFraud = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Fraud Detection & Prevention</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-8 h-8 text-red-600" />
          <div>
            <h3 className="text-xl font-bold text-gray-900">Active Fraud Prevention Systems</h3>
            <p className="text-gray-700">Multi-layered security monitoring all transactions</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-white rounded-lg p-4">
            <CheckCircle className="w-6 h-6 text-green-600 mb-2" />
            <div className="font-semibold text-gray-900">KYC Verification</div>
            <div className="text-sm text-gray-600">Smile ID & Onfido</div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <CheckCircle className="w-6 h-6 text-green-600 mb-2" />
            <div className="font-semibold text-gray-900">GPS Verification</div>
            <div className="text-sm text-gray-600">Google Maps API</div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <CheckCircle className="w-6 h-6 text-green-600 mb-2" />
            <div className="font-semibold text-gray-900">Document Signing</div>
            <div className="text-sm text-gray-600">Digital signatures</div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <CheckCircle className="w-6 h-6 text-green-600 mb-2" />
            <div className="font-semibold text-gray-900">Anomaly Detection</div>
            <div className="text-sm text-gray-600">AI-powered</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Fraud Alerts</h3>
        <div className="space-y-3">
          {fraudAlerts.map((alert) => (
            <div key={alert.id} className="border border-red-200 rounded-lg p-4 bg-red-50">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                  <div>
                    <div className="font-bold text-gray-900">{alert.type}</div>
                    <div className="text-sm text-gray-600">{alert.farmer}</div>
                  </div>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                  alert.severity === 'High' ? 'bg-red-600 text-white' : 'bg-amber-500 text-white'
                }`}>
                  {alert.severity}
                </span>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-red-200">
                <div className="text-sm text-gray-600">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  {alert.date}
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 transition">
                    Investigate
                  </button>
                  <button className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition">
                    Take Action
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Settings Section
  const renderSettings = () => (
    <div id="settings" className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Institution Settings</h2>
      
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Security & Access</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-gray-600" />
              <div>
                <div className="font-medium">Two-Factor Authentication</div>
                <div className="text-sm text-gray-600">Required for all admin accounts</div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-gray-600" />
              <div>
                <div className="font-medium">Fraud Alert Notifications</div>
                <div className="text-sm text-gray-600">Instant alerts for suspicious activity</div>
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
        <h3 className="font-semibold text-gray-900 mb-4">API Integrations</h3>
        <div className="space-y-3">
          {[
            { name: 'M-PESA Daraja API', status: 'Connected', icon: CheckCircle, color: 'text-green-600' },
            { name: 'Smile Identity KYC', status: 'Connected', icon: CheckCircle, color: 'text-green-600' },
            { name: 'OpenWeather API', status: 'Connected', icon: CheckCircle, color: 'text-green-600' },
            { name: 'Google Maps API', status: 'Connected', icon: CheckCircle, color: 'text-green-600' }
          ].map((integration, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
              <div className="flex items-center gap-2">
                <integration.icon className={`w-5 h-5 ${integration.color}`} />
                <span className="font-medium text-gray-700">{integration.name}</span>
              </div>
              <span className="text-sm text-green-600 font-semibold">{integration.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Smart Loan Analysis (Scored & Weighted factors + Weather/Crop logic)
  const renderSmartAnalysis = () => {
    // Feature weights used by the AI model (illustrative)
    const featureWeights = [
      { name: 'Estimated Income Post-Yield', weight: 22 },
      { name: 'Crop Market Value', weight: 18 },
      { name: 'Weather & Climate Impact', weight: 18 },
      { name: 'Securities/Collateral Check', weight: 15 },
      { name: 'Farming Practices', weight: 15 },
      { name: 'Farm Size & Yield Capacity', weight: 12 },
    ];

    const weightColors = ['#34d399','#60a5fa','#fbbf24','#f87171','#a78bfa','#10b981'];

    return (
      <div className="space-y-6">
        {smartLoanAnalyses.map((item, idx) => {
          // derive insurance status from breakdown factors if present
          const hasInsurance = !item.analysis.breakdownFactors.some(f => (f.factor || '').toLowerCase().includes('insurance') && (f.value || '').toLowerCase() === 'no');

          const decisionColor = item.aiDecision.includes('Approved') ? 'bg-green-100 text-green-700' : item.aiDecision.includes('Hold') ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700';

          const pieData = featureWeights.map((fw) => ({ name: fw.name, value: fw.weight }));

          const perfSeries = [
            { name: 'Loan-To-Income', value: Math.round(item.analysis.loanToIncomeRatio * 100) },
            { name: 'Repayment Probability', value: item.analysis.repaymentProbability },
          ];

          const weatherNote = item.analysis.weatherRisk === 'High' ? 'Upcoming drought risk: 42% — yields may drop ~20%. Suggest switching to sorghum.' : 'Weather risk low — rainfall near normal; current crop suitable.';

          return (
            <div key={idx} className="bg-white rounded-xl shadow-sm overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b bg-gray-50">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-gray-900">{item.farmer} • {item.loanId}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${decisionColor}`}>{item.aiDecision}</span>
                      <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">{item.riskLevel} Risk</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {item.location} • {item.farmSize} • Requested: KSh {item.requestedAmount.toLocaleString?.() || item.requestedAmount}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Confidence</div>
                    <div className="text-3xl font-bold text-gray-900">{item.confidence}%</div>
                  </div>
                </div>
              </div>

              <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* AI Decision Summary */}
                <div className="col-span-1 lg:col-span-2 space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-5 h-5 text-green-600" />
                      <div className="font-semibold text-gray-900">Assister Decision Summary</div>
                    </div>
                    <ul className="text-sm text-gray-800 list-disc ml-5 space-y-1">
                      <li>Estimated post-yield income: KSh {item.analysis.estimatedIncome.toLocaleString()}</li>
                      <li>Loan-to-income ratio: {(item.analysis.loanToIncomeRatio).toFixed(2)} • Repayment probability: {item.analysis.repaymentProbability}%</li>
                      <li>Market trend: {item.analysis.marketTrend} • Weather: {item.analysis.rainfallPrediction} ({item.analysis.weatherRisk})</li>
                      <li>Collateral: {item.analysis.collateralVerified ? 'Verified' : 'Not Verified'} • Irrigation: {item.analysis.irrigationAvailable ? 'Available' : 'Not Available'}</li>
                    </ul>
                  </div>

                  {/* Decision Factors list */}
                  <div className="rounded-lg border p-4">
                    <div className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Activity className="w-5 h-5 text-blue-600" /> Assister Decision Factors (Scored & Weighted)
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {item.analysis.breakdownFactors.map((f, i) => (
                        <div key={i} className="p-3 rounded-lg border hover:border-blue-400 transition">
                          <div className="flex items-center justify-between mb-1">
                            <div className="font-medium text-gray-900">{f.factor}</div>
                            <span className={`text-xs px-2 py-0.5 rounded ${f.positive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{f.positive ? 'Positive' : 'Negative'}</span>
                          </div>
                          <div className="text-sm text-gray-600">{f.impact}</div>
                          {f.value && <div className="text-sm"><span className="text-gray-500">Value: </span><span className="font-semibold text-gray-900">{f.value}</span></div>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Crop Recommendation */}
                  <div className="rounded-lg border p-4">
                    <div className="font-semibold text-gray-900 mb-3">Crop Recommendation Engine</div>
                    <div className="text-sm text-gray-800">
                      Recommended: <span className="font-semibold text-gray-900">{item.analysis.cropRecommendation.recommended}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                      {item.analysis.cropRecommendation.alternatives.map((alt, i) => (
                        <div key={i} className="p-3 rounded-lg bg-gray-50">
                          <div className="font-medium text-gray-900">{alt.crop}</div>
                          <div className="text-xs text-gray-600">{alt.profitability}</div>
                          <div className="text-xs text-gray-700 mt-1">{alt.reason}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Security & Anti-Fraud checks (loan security validation) */}
                  <div className="rounded-lg border p-4">
                    <div className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-gray-700" /> Loan Security Validation
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div className="flex items-center gap-2 p-3 rounded bg-white border">
                        <CheckCircle className={`w-4 h-4 ${item.analysis.collateralVerified ? 'text-green-600' : 'text-red-600'}`} />
                        <span>Collateral {item.analysis.collateralVerified ? 'Verified' : 'Missing'}</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 rounded bg-white border">
                        <CheckCircle className={`w-4 h-4 ${item.analysis.irrigationAvailable ? 'text-green-600' : 'text-red-600'}`} />
                        <span>Irrigation {item.analysis.irrigationAvailable ? 'Available' : 'Not Available'}</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 rounded bg-white border">
                        <CheckCircle className={`w-4 h-4 ${hasInsurance ? 'text-green-600' : 'text-red-600'}`} />
                        <span>Crop Insurance {hasInsurance ? 'Present' : 'None'}</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 rounded bg-white border">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Audit Trail Enabled</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right column: charts */}
                <div className="space-y-4">
                  {/* Feature weights pie */}
                  <div className="bg-white rounded-lg border p-4">
                    <div className="font-semibold text-gray-900 mb-3">Model Feature Weights</div>
                    <div className="h-52">
                      <ResponsiveContainer width="100%" height="100%">
                        <RPieChart>
                          <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={70} label>
                            {pieData.map((entry, i) => (
                              <Cell key={`cell-${i}`} fill={weightColors[i % weightColors.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </RPieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Performance forecasts */}
                  <div className="bg-white rounded-lg border p-4">
                    <div className="font-semibold text-gray-900 mb-3">Performance Forecasts</div>
                    <div className="h-40">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={perfSeries}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis domain={[0, 100]} />
                          <Tooltip />
                          <Bar dataKey="value" fill="#34d399" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="text-xs text-gray-600 mt-2">Repayment probability is based on yield, market trends, and collateral strength.</div>
                  </div>

                  {/* Weather & crop prediction logic */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="font-semibold text-gray-900 mb-1">Weather & Crop Prediction</div>
                    <div className="text-sm text-gray-800">{weatherNote}</div>
                  </div>
                </div>
              </div>

              {/* Footer actions */}
              <div className="px-6 py-4 border-t flex items-center justify-between bg-gray-50">
                <div className="text-sm text-gray-600">Harvest ETA: {item.analysis.harvestDate}</div>
                <div className="flex gap-2">
                  <button onClick={() => setActiveTab('explainability')} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium">
                    <Eye className="w-4 h-4 inline mr-1" /> View Explainability
                  </button>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium">Reject</button>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-medium">Approve</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'farmers':
        return renderFarmers();
      case 'loans':
        return renderLoans();
      case 'smart-analysis':
        return renderSmartAnalysis();
      case 'credit':
        return renderCreditScoring();
      case 'explainability':
        return renderExplainability();
      case 'analytics':
        return renderAnalytics();
      case 'fraud':
        return renderFraud();
      case 'transactions':
        return renderDashboard(); // Placeholder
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
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">AgriFinance</h1>
                <p className="text-xs text-gray-600">Financial Institution Portal</p>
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

export default FinancialPortal;
