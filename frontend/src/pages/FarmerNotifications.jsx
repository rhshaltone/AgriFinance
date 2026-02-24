import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, CheckCircle, XCircle, FileText, DollarSign, 
  ArrowLeft, Clock, AlertCircle, Building2
} from 'lucide-react';

function FarmerNotifications() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'document_request',
      institution: 'ABC Bank Ltd',
      institutionType: 'Commercial Bank',
      requestDate: '2024-03-25',
      reason: 'Need to verify land ownership for loan processing',
      status: 'pending',
      documentsRequested: ['Title Deed', 'Land Registry Certificate']
    },
    {
      id: 2,
      type: 'document_request',
      institution: 'Farmers SACCO',
      institutionType: 'SACCO',
      requestDate: '2024-03-24',
      reason: 'Loan collateral verification for KES 150,000 agricultural loan',
      status: 'pending',
      documentsRequested: ['Title Deed']
    },
    {
      id: 3,
      type: 'loan_approved',
      institution: 'Cooperative Bank',
      amount: 'KES 100,000',
      approvalReason: 'Strong credit score and consistent yield history',
      approvalDate: '2024-03-20',
      status: 'approved'
    },
    {
      id: 4,
      type: 'loan_rejected',
      institution: 'XYZ Microfinance',
      amount: 'KES 50,000',
      rejectionReason: 'Insufficient credit history - please build credit score',
      rejectionDate: '2024-03-18',
      status: 'rejected'
    }
  ]);

  const handleApproveAccess = (notification) => {
    const confirmation = window.confirm(
      `Grant access to your private documents?\n\n` +
      `Institution: ${notification.institution}\n` +
      `Documents: ${notification.documentsRequested.join(', ')}\n` +
      `Reason: ${notification.reason}\n\n` +
      `They will be able to view these documents for loan processing.`
    );
    
    if (confirmation) {
      setNotifications(notifications.map(n => 
        n.id === notification.id 
          ? { ...n, status: 'approved' }
          : n
      ));
      alert(`Access granted to ${notification.institution}\nThey can now view your ${notification.documentsRequested.join(', ')}`);
    }
  };

  const handleRejectAccess = (notification) => {
    const reason = prompt('Please provide a reason for rejecting this request (optional):');
    
    setNotifications(notifications.map(n => 
      n.id === notification.id 
        ? { ...n, status: 'rejected', rejectionReason: reason || 'Rejected by farmer' }
        : n
    ));
    
    alert(
      `Access request rejected\n\n` +
      `Institution: ${notification.institution}\n` +
      `They will be notified of your decision.`
    );
  };

  const pendingRequests = notifications.filter(n => n.type === 'document_request' && n.status === 'pending');
  const loanUpdates = notifications.filter(n => n.type === 'loan_approved' || n.type === 'loan_rejected');
  const processedRequests = notifications.filter(n => n.type === 'document_request' && n.status !== 'pending');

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
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/farmer')}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="bg-green-500 p-2 rounded-lg">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Notifications & Requests</h1>
              <p className="text-sm text-gray-600">Manage document access and view loan updates</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Pending Requests</p>
                <p className="text-3xl font-bold text-amber-600">{pendingRequests.length}</p>
              </div>
              <Clock className="w-10 h-10 text-amber-500" />
            </div>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Loan Updates</p>
                <p className="text-3xl font-bold text-blue-600">{loanUpdates.length}</p>
              </div>
              <DollarSign className="w-10 h-10 text-blue-500" />
            </div>
          </div>
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Notifications</p>
                <p className="text-3xl font-bold text-gray-900">{notifications.length}</p>
              </div>
              <Bell className="w-10 h-10 text-gray-500" />
            </div>
          </div>
        </div>

        {/* Pending Document Access Requests */}
        {pendingRequests.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-amber-400" />
              Pending Document Access Requests
            </h2>
            <div className="space-y-4">
              {pendingRequests.map((notification) => (
                <div key={notification.id} className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-amber-100 p-3 rounded-lg">
                      <FileText className="w-8 h-8 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">{notification.institution}</h3>
                          <p className="text-sm text-gray-600 flex items-center gap-2">
                            <Building2 className="w-4 h-4" />
                            {notification.institutionType} • Requested on {notification.requestDate}
                          </p>
                        </div>
                        <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold">
                          Pending Your Approval
                        </span>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <p className="text-sm text-gray-600 mb-2"><strong>Documents Requested:</strong></p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {notification.documentsRequested.map((doc, idx) => (
                            <span key={idx} className="bg-amber-50 border border-amber-200 px-3 py-1 rounded-full text-sm font-semibold text-amber-700">
                              {doc}
                            </span>
                          ))}
                        </div>
                        <p className="text-sm text-gray-600"><strong>Reason:</strong></p>
                        <p className="text-sm text-gray-800 mt-1">{notification.reason}</p>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => handleApproveAccess(notification)}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                        >
                          <CheckCircle className="w-5 h-5" />
                          Approve Access
                        </button>
                        <button
                          onClick={() => handleRejectAccess(notification)}
                          className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                        >
                          <XCircle className="w-5 h-5" />
                          Reject Request
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Loan Updates */}
        {loanUpdates.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <DollarSign className="w-6 h-6 text-blue-400" />
              Loan Application Updates
            </h2>
            <div className="space-y-4">
              {loanUpdates.map((notification) => (
                <div key={notification.id} className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${notification.type === 'loan_approved' ? 'bg-green-100' : 'bg-red-100'}`}>
                      {notification.type === 'loan_approved' ? (
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      ) : (
                        <XCircle className="w-8 h-8 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">{notification.institution}</h3>
                          <p className="text-sm text-gray-600">
                            {notification.type === 'loan_approved' ? notification.approvalDate : notification.rejectionDate}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          notification.type === 'loan_approved' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {notification.type === 'loan_approved' ? 'Approved' : 'Rejected'}
                        </span>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-2">
                          <strong>Amount:</strong> {notification.amount}
                        </p>
                        <p className="text-sm text-gray-600 mb-2">
                          <strong>{notification.type === 'loan_approved' ? 'Approval' : 'Rejection'} Reason:</strong>
                        </p>
                        <p className="text-sm text-gray-800">
                          {notification.type === 'loan_approved' ? notification.approvalReason : notification.rejectionReason}
                        </p>
                      </div>

                      {notification.type === 'loan_approved' && (
                        <button className="mt-4 bg-green-600 hover:bg-green-700 text-white py-2 px-6 rounded-lg font-semibold transition">
                          View Loan Details
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Processed Requests */}
        {processedRequests.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Processed Requests</h2>
            <div className="space-y-4">
              {processedRequests.map((notification) => (
                <div key={notification.id} className="bg-white/80 backdrop-blur-sm rounded-xl shadow p-6 opacity-75">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-gray-900">{notification.institution}</h3>
                      <p className="text-sm text-gray-600">
                        {notification.documentsRequested.join(', ')} • {notification.requestDate}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      notification.status === 'approved' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {notification.status === 'approved' ? 'Access Granted' : 'Request Rejected'}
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

export default FarmerNotifications;
