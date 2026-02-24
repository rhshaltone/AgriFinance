import { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminDashboard.css';
import FraudMonitor from '../admin/FraudMonitor';
import WeatherPanel from '../admin/WeatherPanel';
import AIReports from '../admin/AIReports';
import MapPanel from '../admin/MapPanel';
import DocumentsPanel from '../admin/DocumentsPanel';
import APIStatus from '../admin/APIStatus';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Mock admin role (could come from auth context)
  const [adminRole] = useState('Super Admin');

  // Finance stats (from API)
  const [financeStats, setFinanceStats] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  useEffect(() => {
    const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';
    (async () => {
      try {
        const resp = await axios.get(`${baseURL}/financial/statistics`);
        setFinanceStats(resp.data || {});
      } catch (_) {
        setFinanceStats(null);
      }
    })();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      // Load farmers
      const farmersRes = await axios.get('http://localhost:5000/api/farmers');
      setFarmers(farmersRes.data);

      // Calculate stats
      const totalFarmers = farmersRes.data.length;
      const verifiedFarmers = farmersRes.data.filter(f => f.verificationStatus === 'Verified').length;
      const avgCreditScore = farmersRes.data.reduce((sum, f) => sum + (f.creditScore || 0), 0) / totalFarmers || 0;

      setStats({
        totalFarmers,
        verifiedFarmers,
        pendingVerification: totalFarmers - verifiedFarmers,
        avgCreditScore: avgCreditScore.toFixed(1),
        totalLoans: farmersRes.data.reduce((sum, f) => sum + (f.loanHistory?.length || 0), 0),
        activeFarmers: farmersRes.data.filter(f => f.verificationStatus === 'Verified').length
      });
    } catch (error) {
      console.error('Error loading dashboard:', error);
    }
    setLoading(false);
  };

  const verifyFarmer = async (farmerId) => {
    try {
      await axios.patch(`http://localhost:5000/api/farmers/${farmerId}`, {
        verificationStatus: 'Verified'
      });
      loadDashboardData();
      alert('Farmer verified successfully!');
    } catch (error) {
      alert('Error verifying farmer: ' + error.message);
    }
  };

  const deleteFarmer = async (farmerId) => {
    if (!confirm('Are you sure you want to delete this farmer?')) return;
    
    try {
      await axios.delete(`http://localhost:5000/api/farmers/${farmerId}`);
      loadDashboardData();
      alert('Farmer deleted successfully!');
    } catch (error) {
      alert('Error deleting farmer: ' + error.message);
    }
  };

  const getCreditScore = async (farmerId) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/v1/financial/risk-assessment/${farmerId}`);
      alert(`Credit Score: ${response.data.data.creditScore}\nRisk: ${response.data.data.riskCategory}\n${response.data.data.recommendation}`);
    } catch (error) {
      alert('Error getting credit score: ' + error.message);
    }
  };

  if (loading) {
    return <div className="admin-loading">Loading admin dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>🔐 Admin Dashboard</h1>
        <p>Full Platform Access & Control</p>
      </div>

      {/* Stats Overview */}
      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>{stats.totalFarmers}</h3>
              <p>Total Farmers</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3>{stats.verifiedFarmers}</h3>
              <p>Verified</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-content">
              <h3>{stats.pendingVerification}</h3>
              <p>Pending</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>{stats.avgCreditScore}</h3>
              <p>Avg Credit Score</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>{stats.totalLoans}</h3>
              <p>Total Loans</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🌾</div>
            <div className="stat-content">
              <h3>{stats.activeFarmers}</h3>
              <p>Active Farmers</p>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="admin-tabs">
        <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>📊 Overview</button>
        <button className={activeTab === 'farmers' ? 'active' : ''} onClick={() => setActiveTab('farmers')}>👥 User Management</button>
        <button className={activeTab === 'verification' ? 'active' : ''} onClick={() => setActiveTab('verification')}>✅ Verification Queue</button>
        <button className={activeTab === 'ai' ? 'active' : ''} onClick={() => setActiveTab('ai')}>🧠 AI Models</button>
        <button className={activeTab === 'fraud' ? 'active' : ''} onClick={() => setActiveTab('fraud')}>🛡️ Fraud & Security</button>
        <button className={activeTab === 'finance' ? 'active' : ''} onClick={() => setActiveTab('finance')}>💵 Finance</button>
        <button className={activeTab === 'analytics' ? 'active' : ''} onClick={() => setActiveTab('analytics')}>📈 Analytics</button>
        <button className={activeTab === 'market' ? 'active' : ''} onClick={() => setActiveTab('market')}>🧺 Marketplace</button>
        <button className={activeTab === 'cloud' ? 'active' : ''} onClick={() => setActiveTab('cloud')}>☁️ Cloud & APIs</button>
        <button className={activeTab === 'audit' ? 'active' : ''} onClick={() => setActiveTab('audit')}>🧾 Audit Logs</button>
        <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>⚙️ Settings</button>
        <button className={activeTab === 'api' ? 'active' : ''} onClick={() => setActiveTab('api')}>🔌 API Access</button>
      </div>

      {/* Tab Content */}
      <div className="admin-content">
        {activeTab === 'overview' && (
          <div className="overview-section">
            <h2>Platform Overview</h2>
            <div className="overview-cards">
              <div className="overview-card">
                <h3>🎯 Quick Actions</h3>
                <button onClick={loadDashboardData}>🔄 Refresh Data</button>
                <button onClick={() => setActiveTab('verification')}>✅ Review Pending</button>
                <button onClick={() => setActiveTab('farmers')}>👥 View All Users</button>
              </div>
              <div className="overview-card">
                <h3>📊 Recent Activity</h3>
                <p>Last farmer registered: {farmers[0]?.firstName || 'None'}</p>
                <p>Total registrations today: {farmers.filter(f => {
                  const today = new Date().toDateString();
                  return new Date(f.createdAt).toDateString() === today;
                }).length}</p>
              </div>
              <div className="overview-card">
                <h3>⚡ System Status</h3>
                <p>Role: {adminRole}</p>
                <p>✅ Database: Connected</p>
                <p>✅ API: Running</p>
                <p>✅ AgriFin AI Assister: Active</p>
              </div>
            </div>
            <div className="overview-cards" style={{ marginTop: 16 }}>
              <div className="overview-card">
                <h3>🚨 Fraud Alerts</h3>
                <ul>
                  <li>Duplicate ID detected (High) — Investigating</li>
                  <li>Suspicious GPS variance (Medium) — Resolved</li>
                </ul>
              </div>
              <WeatherPanel />
              <div className="overview-card">
                <h3>💵 Disbursement</h3>
                <p>Active loans: {financeStats?.activeLoans ?? stats?.totalLoans ?? 0}</p>
                <p>Total disbursed (KSh): {financeStats?.totalDisbursed ? financeStats.totalDisbursed.toLocaleString() : '45,000,000'}</p>
              </div>
            </div>

            {/* API status and map */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
              <div className="lg:col-span-1"><APIStatus /></div>
              <div className="lg:col-span-2">
                <MapPanel farmers={farmers} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'farmers' && (
          <div className="farmers-section">
            <h2>User Management</h2>
            <p>Manage Farmers, Lenders, Buyers, and Agents. (Showing farmers)</p>
            <div className="farmers-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Region</th>
                    <th>Farm Size</th>
                    <th>Status</th>
                    <th>Credit Score</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {farmers.map(farmer => (
                    <tr key={farmer._id}>
                      <td>{farmer.firstName} {farmer.lastName}</td>
                      <td>{farmer.phoneNumber}</td>
                      <td>{farmer.region}</td>
                      <td>{farmer.farmSize} acres</td>
                      <td>
                        <span className={`status-badge ${farmer.verificationStatus?.toLowerCase()}`}>
                          {farmer.verificationStatus || 'Pending'}
                        </span>
                      </td>
                      <td>{farmer.creditScore || 'N/A'}</td>
                      <td className="actions">
                        <button onClick={() => getCreditScore(farmer._id)} title="Get Credit Score">📊</button>
                        <button onClick={() => verifyFarmer(farmer._id)} title="Verify">✅</button>
                        <button onClick={() => deleteFarmer(farmer._id)} title="Delete" className="danger">🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'verification' && (
          <div className="verification-section">
            <h2>Verification Queue</h2>
            <div className="verification-list">
              {farmers.filter(f => f.verificationStatus !== 'Verified').map(farmer => (
                <div key={farmer._id} className="verification-card">
                  <div className="farmer-info">
                    <h3>{farmer.firstName} {farmer.lastName}</h3>
                    <p>📱 {farmer.phoneNumber}</p>
                    <p>📍 {farmer.region}</p>
                    <p>🌾 {farmer.farmSize} acres - {farmer.cropTypes?.join(', ')}</p>
                    <p>🆔 {farmer.nationalId}</p>
                  </div>
                  <div className="verification-actions">
                    <button onClick={() => verifyFarmer(farmer._id)} className="verify-btn">
                      ✅ Verify Farmer
                    </button>
                    <button onClick={() => deleteFarmer(farmer._id)} className="reject-btn">
                      ❌ Reject
                    </button>
                  </div>
                </div>
              ))}
              {farmers.filter(f => f.verificationStatus !== 'Verified').length === 0 && (
                <p className="no-data">No pending verifications! 🎉</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="analytics-section">
            <h2>AgriFin AI Assister Control Center</h2>
            <div className="analytics-grid">
              <div className="analytics-card">
                <h3>🧠 Train New Model</h3>
                <p>Start a new training job using latest repayment data.</p>
                <button onClick={() => alert('Training started (mock).')}>🚀 Train Model</button>
              </div>
              <div className="analytics-card">
                <h3>⚖️ Algorithm Weights</h3>
                <ul>
                  <li>Estimated Income Post-Yield: 22</li>
                  <li>Crop Market Value: 18</li>
                  <li>Weather & Climate Impact: 18</li>
                  <li>Collateral Check: 15</li>
                  <li>Farming Practices: 15</li>
                  <li>Farm Size & Yield: 12</li>
                </ul>
                <button onClick={() => alert('Weights saved (mock).')}>💾 Save Weights</button>
              </div>
              <AIReports />
            </div>
          </div>
        )}

        {activeTab === 'fraud' && <FraudMonitor />}

        {activeTab === 'finance' && (
          <div className="analytics-section">
            <h2>Financial Operations</h2>
            <div className="analytics-grid">
              <div className="analytics-card">
                <h3>💳 Loan Requests</h3>
                <p>Review requests and AI reasoning.</p>
                <button onClick={() => alert('Loaded loans (mock).')}>📥 Load Loans</button>
              </div>
              <div className="analytics-card">
                <h3>📈 Interest Model</h3>
                <p>Current base rate: 12.5%</p>
                <button onClick={() => alert('Interest updated (mock).')}>✏️ Update Interest</button>
              </div>
              <div className="analytics-card">
                <h3>🤝 Partners</h3>
                <p>Manage banks & saccos.</p>
                <button onClick={() => alert('Partners loaded (mock).')}>🏦 View Partners</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (() => {
          const low = farmers.filter(f => (f.creditScore || 0) >= 75).length;
          const mid = farmers.filter(f => (f.creditScore || 0) >= 50 && (f.creditScore || 0) < 75).length;
          const high = farmers.filter(f => (f.creditScore || 0) < 50).length;
          const riskData = [
            { name: 'Low', value: low, color: '#22c55e' },
            { name: 'Medium', value: mid, color: '#f59e0b' },
            { name: 'High', value: high, color: '#ef4444' },
          ];

          // Monthly growth (mock from createdAt or fallback)
          const months = ['May','Jun','Jul','Aug','Sep','Oct'];
          const growthData = months.map((m,i) => ({ name: m, users: Math.max(0, Math.round((farmers.length/(i+1)) + i*5)) }));

          // Regional distribution
          const regions = Array.from(new Set(farmers.map(f => f.region))).filter(Boolean);
          const regionData = regions.map(r => ({ name: r, count: farmers.filter(f => f.region === r).length }));

          return (
            <div className="analytics-section">
              <h2>Platform Analytics</h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-sm p-4">
                  <h3 className="font-semibold mb-3">📊 Risk Distribution</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie data={riskData} dataKey="value" nameKey="name" label outerRadius={70}>
                        {riskData.map((d,i) => (<Cell key={i} fill={d.color} />))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-4 lg:col-span-2">
                  <h3 className="font-semibold mb-3">👥 User Growth</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={growthData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <div className="bg-white rounded-xl shadow-sm p-4">
                  <h3 className="font-semibold mb-3">🌍 Regional Distribution</h3>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={regionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-4">
                  <h3 className="font-semibold mb-3">🌾 Top Crops</h3>
                  <div className="space-y-2">
                    {Object.entries(
                      farmers.flatMap(f => f.cropTypes || []).reduce((acc, crop) => { acc[crop] = (acc[crop]||0)+1; return acc; }, {})
                    ).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([crop,count]) => (
                      <div key={crop} className="flex items-center justify-between p-2 rounded bg-gray-50">
                        <span className="text-sm font-medium">{crop}</span>
                        <span className="text-sm text-gray-600">{count} farmers</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {activeTab === 'market' && (
          <div className="analytics-section">
            <h2>Marketplace & Content</h2>
            <div className="analytics-grid">
              <div className="analytics-card">
                <h3>🧺 Listings Moderation</h3>
                <p>Approve/reject produce & tools.</p>
                <button onClick={() => alert('Moderation queue opened (mock).')}>📝 Review Listings</button>
              </div>
              <div className="analytics-card">
                <h3>🧠 NLP Moderation</h3>
                <p>Scam detection via AI.</p>
                <button onClick={() => alert('NLP scan triggered (mock).')}>🔎 Scan Content</button>
              </div>
              <div className="analytics-card">
                <h3>📣 Partner Banners</h3>
                <p>Manage ad placements.</p>
                <button onClick={() => alert('Ads manager opened (mock).')}>📦 Manage Ads</button>
              </div>
            </div>
            <div className="mt-6">
              <DocumentsPanel />
            </div>
          </div>
        )}

        {activeTab === 'cloud' && (
          <div className="analytics-section">
            <h2>Cloud & API Configuration</h2>
            <div className="analytics-grid">
              <div className="analytics-card">
                <h3>🔑 Credentials</h3>
                <p>Firebase/GCP/AWS keys stored securely.</p>
                <button onClick={() => alert('Rotate keys (mock).')}>🔁 Rotate Keys</button>
              </div>
              <div className="analytics-card">
                <h3>🧩 Feature Toggles</h3>
                <ul>
                  <li>Weather API: Enabled</li>
                  <li>ML Service: Enabled</li>
                  <li>Blockchain: Enabled</li>
                </ul>
                <button onClick={() => alert('Toggles saved (mock).')}>💾 Save</button>
              </div>
              <div className="analytics-card">
                <h3>🚀 Auto-Deploy</h3>
                <p>Model retraining on schedule.</p>
                <button onClick={() => alert('Deployment triggered (mock).')}>⚡ Trigger Deploy</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="analytics-section">
            <h2>Audit Trail & Logs</h2>
            <div className="farmers-table">
              <table>
                <thead>
                  <tr>
                    <th>When</th>
                    <th>Admin</th>
                    <th>Action</th>
                    <th>Target</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>2024-10-29 11:12</td>
                    <td>superadmin@agri</td>
                    <td>Verified Farmer</td>
                    <td>FRM-001</td>
                  </tr>
                  <tr>
                    <td>2024-10-28 09:47</td>
                    <td>finance@agri</td>
                    <td>Approved Loan</td>
                    <td>LN-003</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <button onClick={() => alert('Exported (mock).')}>⬇️ Export CSV</button>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="analytics-section">
            <h2>Settings & Backup</h2>
            <div className="analytics-grid">
              <div className="analytics-card">
                <h3>🧑‍💼 Roles</h3>
                <p>Super Admin, Finance Admin, Support Admin, Developer Admin</p>
              </div>
              <div className="analytics-card">
                <h3>💾 Backups</h3>
                <p>Database snapshots: Daily 02:00 EAT</p>
                <button onClick={() => alert('Backup triggered (mock).')}>🗄️ Run Backup</button>
              </div>
              <div className="analytics-card">
                <h3>🔧 Maintenance</h3>
                <p>Maintenance mode: Off</p>
                <button onClick={() => alert('Maintenance toggled (mock).')}>🛠️ Toggle</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'api' && (
          <div className="api-section">
            <h2>🔌 API Endpoints</h2>
            <div className="api-list">
              <div className="api-card">
                <h3>Farmers API</h3>
                <code>GET /api/farmers</code>
                <code>POST /api/farmers</code>
                <code>GET /api/farmers/:id</code>
                <code>PATCH /api/farmers/:id</code>
                <code>DELETE /api/farmers/:id</code>
              </div>
              <div className="api-card">
                <h3>Credit Scoring API</h3>
                <code>GET /api/v1/financial/applicants</code>
                <code>GET /api/v1/financial/risk-assessment/:id</code>
                <code>GET /api/v1/financial/farmer-profile/:id</code>
                <code>GET /api/v1/financial/statistics</code>
                <code>POST /api/v1/financial/batch-assessment</code>
              </div>
              <div className="api-card">
                <h3>External Data APIs</h3>
                <code>FAO API - Crop Prices</code>
                <code>Satellite/NDVI - Crop Health</code>
                <code>Kenya Markets - Local Prices</code>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
