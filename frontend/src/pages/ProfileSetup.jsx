import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, MapPin, Phone, Home, Sprout, FileText, 
  Upload, Camera, CheckCircle, AlertCircle, Building2, Loader2
} from 'lucide-react';
import { auth } from '../config/firebase';
import farmerService from '../services/farmerService';

function ProfileSetup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState('farmer'); // farmer, sacco, admin
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: '',
    nationalId: '',
    phoneNumber: '',
    email: '',
    
    // Location
    county: '',
    subCounty: '',
    ward: '',
    gpsLatitude: '',
    gpsLongitude: '',
    
    // Farm Details (for farmers)
    farmSize: '',
    farmSizeUnit: 'acres',
    cropTypes: [],
    landOwnership: 'owned',
    
    // Documents
    idDocument: null,
    titleDeed: null,
    farmPhoto: null,
    
    // Sacco Details
    saccoName: '',
    saccoRegNumber: '',
    assignedArea: '',
    role: '',
    
    // Admin Details
    adminRole: 'county',
    assignedCounties: [],
    securePassphrase: ''
  });

  const [location, setLocation] = useState({ status: 'idle', error: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const kenyanCounties = [
    'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Kiambu', 
    'Machakos', 'Meru', 'Nyeri', 'Kakamega', 'Bungoma', 'Kitui',
    'Kilifi', 'Kwale', 'Garissa', 'Mandera', 'Wajir', 'Marsabit'
  ];

  const cropOptions = [
    'Maize', 'Beans', 'Wheat', 'Rice', 'Potatoes', 'Tea', 
    'Coffee', 'Sugarcane', 'Tomatoes', 'Kales', 'Bananas', 'Avocado'
  ];

  // Capture GPS Location
  const captureLocation = () => {
    setLocation({ status: 'loading', error: null });
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            gpsLatitude: position.coords.latitude.toFixed(6),
            gpsLongitude: position.coords.longitude.toFixed(6)
          });
          setLocation({ status: 'success', error: null });
        },
        (error) => {
          setLocation({ status: 'error', error: error.message });
        }
      );
    } else {
      setLocation({ status: 'error', error: 'Geolocation not supported' });
    }
  };

  const handleFileUpload = (field, file) => {
    setFormData({ ...formData, [field]: file });
  };

  const handleCropToggle = (crop) => {
    const crops = formData.cropTypes.includes(crop)
      ? formData.cropTypes.filter(c => c !== crop)
      : [...formData.cropTypes, crop];
    setFormData({ ...formData, cropTypes: crops });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Get current user from Firebase
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error('No user logged in');
      }

      // Split full name into first and last name
      const nameParts = formData.fullName.trim().split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      // Prepare farmer data for API
      const farmerData = {
        userId: currentUser.uid,
        firstName,
        lastName,
        email: formData.email || currentUser.email,
        phoneNumber: formData.phoneNumber,
        nationalId: formData.nationalId,
        dateOfBirth: new Date('1990-01-01'), // Default, update in profile later
        gender: 'male', // Default, update in profile later
        county: formData.county,
        subCounty: formData.subCounty,
        ward: formData.ward,
        village: '',
        farmSize: parseFloat(formData.farmSize) || 0,
        farmDetails: {
          farmSize: parseFloat(formData.farmSize) || 0,
          ownershipType: formData.landOwnership,
          coordinates: {
            latitude: parseFloat(formData.gpsLatitude) || 0,
            longitude: parseFloat(formData.gpsLongitude) || 0
          },
          mainCrops: formData.cropTypes,
          irrigationType: 'rain-fed' // Default
        }
      };

      // Create farmer profile in database
      const response = await farmerService.createFarmer(farmerData);
      
      console.log('Farmer profile created:', response);
      
      // Store farmer ID in localStorage
      if (response.data && response.data._id) {
        localStorage.setItem('farmerId', response.data._id);
      }

      // Navigate to dashboard
      navigate('/dashboard');
    } catch (err) {
      console.error('Error creating farmer profile:', err);
      setError(err.message || 'Failed to create profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-primary-500 px-4 py-2 rounded-full mb-4">
            <Sprout className="w-5 h-5 text-white" />
            <span className="text-white font-semibold">AgriFinance</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Profile</h1>
          <p className="text-gray-600">First-time setup - We need some information to verify your account</p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  s <= step ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {s < step ? <CheckCircle className="w-6 h-6" /> : s}
                </div>
                {s < 3 && (
                  <div className={`flex-1 h-1 mx-2 ${
                    s < step ? 'bg-primary-500' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Personal Info</span>
            <span>Location & Details</span>
            <span>Documents</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8">
          
          {/* Step 1: Personal Information */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Personal Information</h2>
              
              {/* User Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">I am a:</label>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: 'farmer', label: '👨‍🌾 Farmer', icon: Sprout },
                    { value: 'sacco', label: '🏦 SACCO/Agent', icon: Building2 },
                    { value: 'admin', label: '🛡️ Admin', icon: User }
                  ].map(type => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setUserType(type.value)}
                      className={`p-4 rounded-lg border-2 transition ${
                        userType === type.value
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <type.icon className="w-6 h-6 mx-auto mb-2" />
                      <span className="block text-sm font-medium">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name (as per National ID) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="John Kamau Mwangi"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    National ID / Huduma Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nationalId}
                    onChange={(e) => setFormData({ ...formData, nationalId: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="12345678"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number (M-Pesa linked) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="+254 700 000 000"
                  />
                  <p className="text-xs text-gray-500 mt-1">Used for verification & M-Pesa transactions</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={nextStep}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-lg transition"
              >
                Continue to Location Details →
              </button>
            </div>
          )}

          {/* Step 2: Location & Specific Details */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Location & Details</h2>
              
              {/* Location Section */}
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  Location Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">County *</label>
                    <select
                      required
                      value={formData.county}
                      onChange={(e) => setFormData({ ...formData, county: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">Select County</option>
                      {kenyanCounties.map(county => (
                        <option key={county} value={county}>{county}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Sub-County *</label>
                    <input
                      type="text"
                      required
                      value={formData.subCounty}
                      onChange={(e) => setFormData({ ...formData, subCounty: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      placeholder="e.g. Nakuru East"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ward *</label>
                    <input
                      type="text"
                      required
                      value={formData.ward}
                      onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      placeholder="e.g. Biashara"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={captureLocation}
                    disabled={location.status === 'loading'}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
                  >
                    <MapPin className="w-4 h-4" />
                    {location.status === 'loading' ? 'Capturing GPS...' : 'Capture GPS Location'}
                  </button>
                  {location.status === 'success' && (
                    <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      Location captured: {formData.gpsLatitude}, {formData.gpsLongitude}
                    </p>
                  )}
                  {location.status === 'error' && (
                    <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {location.error}
                    </p>
                  )}
                </div>
              </div>

              {/* Farmer-Specific Fields */}
              {userType === 'farmer' && (
                <div className="bg-green-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Sprout className="w-5 h-5 text-green-600" />
                    Farm Details
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Farm Size *</label>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          step="0.1"
                          required
                          value={formData.farmSize}
                          onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                          placeholder="5.0"
                        />
                        <select
                          value={formData.farmSizeUnit}
                          onChange={(e) => setFormData({ ...formData, farmSizeUnit: e.target.value })}
                          className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                        >
                          <option value="acres">Acres</option>
                          <option value="hectares">Hectares</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Land Ownership *</label>
                      <select
                        required
                        value={formData.landOwnership}
                        onChange={(e) => setFormData({ ...formData, landOwnership: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="owned">Owned (with Title Deed)</option>
                        <option value="leased">Leased</option>
                        <option value="family">Family Land</option>
                        <option value="cooperative">Cooperative</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Crops Grown * (Select all that apply)</label>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                      {cropOptions.map(crop => (
                        <button
                          key={crop}
                          type="button"
                          onClick={() => handleCropToggle(crop)}
                          className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                            formData.cropTypes.includes(crop)
                              ? 'bg-green-500 text-white'
                              : 'bg-white border border-gray-300 text-gray-700 hover:border-green-500'
                          }`}
                        >
                          {crop}
                        </button>
                      ))}
                    </div>
                    {formData.cropTypes.length > 0 && (
                      <p className="text-xs text-gray-600 mt-2">
                        Selected: {formData.cropTypes.join(', ')}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* SACCO-Specific Fields */}
              {userType === 'sacco' && (
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    SACCO Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">SACCO Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.saccoName}
                        onChange={(e) => setFormData({ ...formData, saccoName: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                        placeholder="Nakuru Farmers SACCO"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Registration Number *</label>
                      <input
                        type="text"
                        required
                        value={formData.saccoRegNumber}
                        onChange={(e) => setFormData({ ...formData, saccoRegNumber: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                        placeholder="SACCO/2024/001"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Your Role *</label>
                      <select
                        required
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">Select Role</option>
                        <option value="officer">Loan Officer</option>
                        <option value="agent">Field Agent</option>
                        <option value="manager">Branch Manager</option>
                        <option value="chairman">Chairperson</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Assigned Area</label>
                      <input
                        type="text"
                        value={formData.assignedArea}
                        onChange={(e) => setFormData({ ...formData, assignedArea: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g. Nakuru County"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Admin-Specific Fields */}
              {userType === 'admin' && (
                <div className="bg-purple-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <User className="w-5 h-5 text-purple-600" />
                    Admin Configuration
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Admin Role *</label>
                      <select
                        required
                        value={formData.adminRole}
                        onChange={(e) => setFormData({ ...formData, adminRole: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="super">Super Admin (Full Access)</option>
                        <option value="county">County Admin</option>
                        <option value="data">Data Admin</option>
                        <option value="financial">Financial Admin</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Secure Passphrase *</label>
                      <input
                        type="password"
                        required
                        value={formData.securePassphrase}
                        onChange={(e) => setFormData({ ...formData, securePassphrase: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                        placeholder="2FA Security Key"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg transition"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-lg transition"
                >
                  Continue to Documents →
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Document Upload */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Upload Verification Documents</h2>
              
              <div className="space-y-4">
                {/* National ID */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-primary-500 transition">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <FileText className="w-6 h-6 text-gray-600" />
                      <div>
                        <h3 className="font-semibold text-gray-900">National ID / Passport *</h3>
                        <p className="text-sm text-gray-600">Clear photo or scan (JPG, PNG, PDF)</p>
                      </div>
                    </div>
                    {formData.idDocument && <CheckCircle className="w-6 h-6 text-green-600" />}
                  </div>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={(e) => handleFileUpload('idDocument', e.target.files[0])}
                    className="w-full mt-2"
                    required
                  />
                </div>

                {/* Title Deed (for farmers with owned land) */}
                {userType === 'farmer' && formData.landOwnership === 'owned' && (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-primary-500 transition">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <FileText className="w-6 h-6 text-gray-600" />
                        <div>
                          <h3 className="font-semibold text-gray-900">Title Deed / Land Certificate *</h3>
                          <p className="text-sm text-gray-600">Required for land ownership verification</p>
                        </div>
                      </div>
                      {formData.titleDeed && <CheckCircle className="w-6 h-6 text-green-600" />}
                    </div>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={(e) => handleFileUpload('titleDeed', e.target.files[0])}
                      className="w-full mt-2"
                      required
                    />
                  </div>
                )}

                {/* Farm Photo (for farmers) */}
                {userType === 'farmer' && (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-primary-500 transition">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <Camera className="w-6 h-6 text-gray-600" />
                        <div>
                          <h3 className="font-semibold text-gray-900">Farm Photo (Optional)</h3>
                          <p className="text-sm text-gray-600">Photo showing your farm or produce</p>
                        </div>
                      </div>
                      {formData.farmPhoto && <CheckCircle className="w-6 h-6 text-green-600" />}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload('farmPhoto', e.target.files[0])}
                      className="w-full mt-2"
                    />
                  </div>
                )}
              </div>

              {/* Info Box */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-yellow-800">
                    <p className="font-semibold mb-1">Verification Process</p>
                    <p>Your documents will be verified within 24-48 hours. You'll receive an SMS and email notification once approved. Some features will be limited until verification is complete.</p>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-red-800">
                      <p className="font-semibold mb-1">Error</p>
                      <p>{error}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={loading}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Creating Profile...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Submit for Verification
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default ProfileSetup;
