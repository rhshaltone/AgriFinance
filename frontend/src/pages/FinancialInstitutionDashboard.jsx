import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, TrendingUp, Users, DollarSign, CheckCircle, 
  XCircle, Clock, Eye, ArrowLeft, LogOut, Filter, Search,
  FileText, MapPin, Sprout
} from 'lucide-react';

function FinancialInstitutionDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('pending');

  const pendingApplications = [
    {
      id: 1,
      farmerName: 'John Kamau',
      location: 'Nakuru County',
      farmSize: '5 acres',
      loanAmount: 'KES 150,000',
      creditScore: 750,
      purpose: 'Maize farming expansion',
      appliedDate: '2024-03-20',
      // Public information
      cropType: 'Maize',
      monthlyProduce: '2.5 tons',
      averageYield: '30 tons/year',
      netIncome: 'KES 450,000/year',
      estimatedNetWorth: 'KES 2.5M',
      farmMachinery: ['Tractor', 'Plough', 'Irrigation System'],
      gpsCoordinates: { lat: -0.3031, lng: 36.0800 },
      farmingExperience: '12 years',
      hasPrivateDocsAccess: false,
      privateDocsRequested: false,
      status: 'pending'
    },
    {
      id: 2,
      farmerName: 'Mary Njeri',
      location: 'Kiambu County',
      farmSize: '3 acres',
      loanAmount: 'KES 80,000',
      creditScore: 680,
      purpose: 'Tomato greenhouse',
      appliedDate: '2024-03-22',
      // Public information
      cropType: 'Tomatoes',
      monthlyProduce: '800 kg',
      averageYield: '9.6 tons/year',
      netIncome: 'KES 280,000/year',
      estimatedNetWorth: 'KES 1.2M',
      farmMachinery: ['Greenhouse', 'Drip Irrigation'],
      gpsCoordinates: { lat: -1.0232, lng: 36.9666 },
      farmingExperience: '8 years',
      hasPrivateDocsAccess: false,
      privateDocsRequested: true,
      status: 'pending'
    }
  ];

  const approvedLoans = [
    {
      id: 101,
      farmerName: 'Peter Mwangi',
      location: 'Nyandarua County',
      farmSize: '10 acres',
      loanAmount: 'KES 200,000',
      creditScore: 820,
      approvedDate: '2024-03-15',
      disbursedAmount: 'KES 200,000',
      repaymentStatus: 'On Track'
    }
  ];

  const rejectedApplications = [
    {
      id: 201,
      farmerName: 'David Ochieng',
      location: 'Trans Nzoia County',
      farmSize: '2 acres',
      loanAmount: 'KES 50,000',
      creditScore: 520,
      reason: 'Insufficient credit score',
      rejectedDate: '2024-03-18'
    }
  ];

  const handleApprove = (application) => {
    const reason = prompt('Please provide a reason for approving this loan application:');
    if (reason) {
      alert(
        `Loan Application Approved\n\n` +
        `Farmer: ${application.farmerName}\n` +
        `Amount: ${application.loanAmount}\n` +
        `Approval Reason: ${reason}\n\n` +
        `The farmer will be notified of the approval.`
      );
    }
  };

  const handleReject = (application) => {
    const reason = prompt('Please provide a detailed reason for rejecting this loan application:');
    if (reason) {
      alert(
        `Loan Application Rejected\n\n` +
        `Farmer: ${application.farmerName}\n` +
        `Rejection Reason: ${reason}\n\n` +
        `The farmer will be notified with this explanation.`
      );
    }
  };

  const handleViewDetails = (application) => {
    alert(`Viewing full details for ${application.farmerName}`);
  };

  const handleRequestPrivateDocs = (application) => {
    const reason = prompt('Please provide a reason for requesting access to private documents (Title Deed, etc.):');
    if (reason) {
      alert(
        `Document Access Request Submitted\n\n` +
        `Farmer: ${application.farmerName}\n` +
        `Reason: ${reason}\n\n` +
        `The farmer will be notified and must approve this request before you can access private documents.`
      );
    }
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
              <div className="bg-purple-500 p-2 rounded-lg">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Institution Dashboard</h1>
                <p className="text-sm text-gray-600">Loan Management & Applications</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/financial-login')}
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
                <p className="text-gray-600 text-sm mb-1">Pending Applications</p>
                <p className="text-3xl font-bold text-gray-900">{pendingApplications.length}</p>
              </div>
              <Clock className="w-10 h-10 text-amber-500" />
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Approved Loans</p>
                <p className="text-3xl font-bold text-gray-900">{approvedLoans.length}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Farmers</p>
                <p className="text-3xl font-bold text-gray-900">{pendingApplications.length + approvedLoans.length}</p>
              </div>
              <Users className="w-10 h-10 text-blue-500" />
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Disbursed</p>
                <p className="text-3xl font-bold text-gray-900">KES 200K</p>
              </div>
              <DollarSign className="w-10 h-10 text-purple-500" />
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
                placeholder="Search farmers, applications, locations..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
              onClick={() => setActiveTab('pending')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'pending'
                  ? 'border-b-2 border-purple-500 text-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Pending ({pendingApplications.length})
            </button>
            <button
              onClick={() => setActiveTab('approved')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'approved'
                  ? 'border-b-2 border-purple-500 text-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Approved ({approvedLoans.length})
            </button>
            <button
              onClick={() => setActiveTab('rejected')}
              className={`flex-1 px-6 py-4 font-semibold transition ${
                activeTab === 'rejected'
                  ? 'border-b-2 border-purple-500 text-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Rejected ({rejectedApplications.length})
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'pending' && (
          <div className="space-y-6">
            {pendingApplications.map((application) => (
              <div key={application.id} className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <div className="flex flex-col lg:flex-row justify-between gap-6">
                  {/* Left Side - Farmer Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">{application.farmerName}</h3>
                        <p className="text-gray-600 flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {application.location}
                        </p>
                      </div>
                      <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Pending Review
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Farm Size</p>
                        <p className="font-bold text-gray-900">{application.farmSize}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Loan Amount</p>
                        <p className="font-bold text-gray-900">{application.loanAmount}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Credit Score</p>
                        <p className={`font-bold ${application.creditScore >= 700 ? 'text-green-600' : 'text-amber-600'}`}>
                          {application.creditScore}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-600 mb-1">Crop Type</p>
                        <p className="font-bold text-gray-900">{application.cropType}</p>
                      </div>
                    </div>

                    {/* Detailed Farmer Profile - Public Information */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                      <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Sprout className="w-5 h-5 text-blue-600" />
                        Farmer Profile - Public Information
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600 mb-1">Monthly Produce</p>
                          <p className="font-semibold text-gray-900">{application.monthlyProduce}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 mb-1">Average Yield</p>
                          <p className="font-semibold text-gray-900">{application.averageYield}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 mb-1">Net Income</p>
                          <p className="font-semibold text-green-600">{application.netIncome}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 mb-1">Estimated Net Worth</p>
                          <p className="font-semibold text-green-600">{application.estimatedNetWorth}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 mb-1">Experience</p>
                          <p className="font-semibold text-gray-900">{application.farmingExperience}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 mb-1">GPS Location</p>
                          <p className="font-semibold text-gray-900">
                            {application.gpsCoordinates.lat.toFixed(4)}, {application.gpsCoordinates.lng.toFixed(4)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3">
                        <p className="text-gray-600 mb-2 text-sm">Farm Machinery & Equipment:</p>
                        <div className="flex flex-wrap gap-2">
                          {application.farmMachinery.map((item, idx) => (
                            <span key={idx} className="bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-700 border border-blue-200">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>Purpose:</strong> {application.purpose}
                      </p>
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>Applied:</strong> {application.appliedDate}
                      </p>
                    </div>

                    {/* Private Documents Access Section */}
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                      <div className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <h5 className="font-semibold text-gray-900 mb-1">Private Documents</h5>
                          <p className="text-sm text-gray-600 mb-3">
                            Access to title deeds and sensitive documents requires farmer approval
                          </p>
                          {application.hasPrivateDocsAccess ? (
                            <div className="flex items-center gap-2 text-green-600">
                              <CheckCircle className="w-5 h-5" />
                              <span className="font-semibold">Access Granted - View Documents</span>
                            </div>
                          ) : application.privateDocsRequested ? (
                            <div className="flex items-center gap-2 text-amber-600">
                              <Clock className="w-5 h-5" />
                              <span className="font-semibold">Request Pending Farmer Approval</span>
                            </div>
                          ) : (
                            <button
                              onClick={() => handleRequestPrivateDocs(application)}
                              className="text-sm bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-semibold transition"
                            >
                              Request Access to Private Documents
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Credit Score Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600 font-semibold">Creditworthiness</span>
                        <span className="text-gray-900 font-bold">{application.creditScore}/850</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full ${application.creditScore >= 700 ? 'bg-green-500' : 'bg-amber-500'}`}
                          style={{ width: `${(application.creditScore / 850) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Actions */}
                  <div className="flex flex-col gap-3 lg:w-48">
                    <button
                      onClick={() => handleViewDetails(application)}
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition"
                    >
                      <Eye className="w-5 h-5" />
                      View Details
                    </button>
                    <button
                      onClick={() => handleApprove(application)}
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(application)}
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition"
                    >
                      <XCircle className="w-5 h-5" />
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'approved' && (
          <div className="space-y-6">
            {approvedLoans.map((loan) => (
              <div key={loan.id} className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{loan.farmerName}</h3>
                    <p className="text-gray-600 flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {loan.location}
                    </p>
                  </div>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    Approved
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Farm Size</p>
                    <p className="font-bold text-gray-900">{loan.farmSize}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Loan Amount</p>
                    <p className="font-bold text-gray-900">{loan.loanAmount}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Disbursed</p>
                    <p className="font-bold text-green-600">{loan.disbursedAmount}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Repayment Status</p>
                    <p className="font-bold text-green-600">{loan.repaymentStatus}</p>
                  </div>
                </div>

                <div className="mt-4 text-sm text-gray-600">
                  <strong>Approved:</strong> {loan.approvedDate}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'rejected' && (
          <div className="space-y-6">
            {rejectedApplications.map((application) => (
              <div key={application.id} className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{application.farmerName}</h3>
                    <p className="text-gray-600 flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {application.location}
                    </p>
                  </div>
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <XCircle className="w-4 h-4" />
                    Rejected
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Farm Size</p>
                    <p className="font-bold text-gray-900">{application.farmSize}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Loan Amount</p>
                    <p className="font-bold text-gray-900">{application.loanAmount}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Credit Score</p>
                    <p className="font-bold text-red-600">{application.creditScore}</p>
                  </div>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-sm text-red-800">
                    <strong>Rejection Reason:</strong> {application.reason}
                  </p>
                  <p className="text-sm text-red-600 mt-2">
                    <strong>Rejected:</strong> {application.rejectedDate}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FinancialInstitutionDashboard;
