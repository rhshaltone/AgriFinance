import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import FarmerDashboard from './pages/FarmerDashboard';
import EnhancedFarmerDashboard from './pages/EnhancedFarmerDashboard';
import SaccoDashboard from './pages/SaccoDashboard';
import AdminPanel from './pages/AdminPanel';
import Reports from './pages/Reports';
import UnifiedDashboard from './pages/UnifiedDashboard';
import ProfileSetup from './pages/ProfileSetup';
import PartnerPage from './pages/PartnerPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminAccess from './pages/AdminAccess';
import RoleSelector from './pages/RoleSelector';
import FarmerLogin from './pages/FarmerLogin';
import BuyerLogin from './pages/BuyerLogin';
import BuyerDashboard from './pages/BuyerDashboard';
import FinancialInstitutionLogin from './pages/FinancialInstitutionLogin';
import FinancialInstitutionDashboard from './pages/FinancialInstitutionDashboard';
import AdminLogin from './pages/AdminLogin';
import FarmerNotifications from './pages/FarmerNotifications';
import FarmerPortal from './pages/FarmerPortal';
import BuyerPortal from './pages/BuyerPortal';
import FinancialPortal from './pages/FinancialPortal';
import ProtectedRoute from './components/ProtectedRoute';
import Chat from './pages/Chat';
import Messages from './pages/Messages';

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/admin-access" element={<AdminAccess />} />
          <Route path="/partners" element={<PartnerPage />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          
          {/* Role-based login system */}
          <Route path="/login" element={<RoleSelector />} />
          <Route path="/farmer-login" element={<FarmerLogin />} />
          <Route path="/buyer-login" element={<BuyerLogin />} />
          <Route path="/financial-login" element={<FinancialInstitutionLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          
          {/* Legacy routes */}
          <Route path="/register" element={<Register />} />
          
          {/* Public routes - authentication removed temporarily */}
          <Route path="/profile-setup" element={<ProfileSetup />} />
          <Route path="/dashboard" element={<UnifiedDashboard />} />
          
          {/* Role-specific dashboards */}
          <Route path="/farmer" element={<EnhancedFarmerDashboard />} />
          <Route path="/farmer-portal" element={<FarmerPortal />} />
          <Route path="/farmer-notifications" element={<FarmerNotifications />} />
          <Route path="/buyer-portal" element={<BuyerPortal />} />
          <Route path="/buyer-dashboard" element={<BuyerDashboard />} />
          <Route path="/financial-portal" element={<FinancialPortal />} />
          <Route path="/financial-dashboard" element={<FinancialInstitutionDashboard />} />
          <Route path="/sacco" element={<SaccoDashboard />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/messages" element={<Messages />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
