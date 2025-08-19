import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { DriverDashboard } from './pages/DriverDashboard';
import { GoodsOwnerDashboard } from './pages/GoodsOwnerDashboard';
import Learnmore from './pages/Learnmore';
import ContactSales from './pages/ContactSales';
import { useAuthStore } from './store/authStore';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

// Role-based Route Component
const RoleBasedRoute: React.FC<{
  children: React.ReactNode;
  allowedRole: 'driver' | 'goods_owner'
}> = ({ children, allowedRole }) => {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== allowedRole) {
    const redirectPath = user?.role === 'driver' ? '/driver-dashboard' : '/goods-owner-dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 text-white">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/learnmore" element={<Learnmore />} /> 
          <Route path="/contactsales" element={<ContactSales />} />

          <Route
            path="/driver-dashboard"
            element={
              <RoleBasedRoute allowedRole="driver">
                <DriverDashboard />
              </RoleBasedRoute>
            }
          />

          <Route
            path="/goods-owner-dashboard"
            element={
              <RoleBasedRoute allowedRole="goods_owner">
                <GoodsOwnerDashboard />
              </RoleBasedRoute>
            }
          />

          {/* Catch all route - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route
            path="/protected-example"
            element={
              <ProtectedRoute>
                <div>Protected Content</div>
              </ProtectedRoute>
            }
          />
        </Routes>

        <Footer />

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1f2937',
              color: '#f9fafb',
              border: '1px solid #374151',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#f9fafb',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#f9fafb',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;
