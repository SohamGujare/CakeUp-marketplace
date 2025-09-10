import OrderHistory from './components/OrderHistory';
import OrderConfirmation from './components/OrderConfirmation';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import CakeBot from './components/CakeBot';
import HomePage from './components/HomePage';
import Login from './components/Login';
import Signup from './components/Signup';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import VendorCakeManager from './components/VendorCakeManager';
import AdminDashboard from './components/AdminDashboard';
import CakeDetail from './components/CakeDetail';
import Checkout from './components/Checkout';
import ProtectedRoute from './components/ProtectedRoute';
import OrderDetails from './components/OrderDetails';
import OrderTracking from './components/OrderTracking';
import VendorDashboard from './components/VendorDashboard';
import './App.css';

function App() {
  return (
    <div className="app">
      <AuthProvider>
        <CartProvider>
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password/:token" element={<ResetPassword />} />
              <Route path="/cake/:id" element={<CakeDetail />} />
              <Route path="/order-confirmation" element={<OrderConfirmation />} />
              <Route path="/orders" element={<ProtectedRoute><OrderHistory /></ProtectedRoute>} />
              <Route path="/order-tracking/:id" element={<OrderTracking />} />
              <Route path="/order-details/:id" element={<OrderDetails />} />
              
              {/* Protected Routes - Users */}
              <Route path="/cakebot" element={
                <ProtectedRoute allowedRoles={['user', 'vendor', 'admin']}>
                  <CakeBot />
                </ProtectedRoute>
              } />
              
              {/* Protected Routes - Checkout */}
              <Route path="/checkout" element={
                <ProtectedRoute allowedRoles={['user', 'vendor', 'admin']}>
                  <Checkout />
                </ProtectedRoute>
              } />
              
              {/* Protected Routes - Vendors Only */}
              <Route path="/vendor/dashboard" element={
                <ProtectedRoute allowedRoles={['vendor', 'admin']}>
                  <VendorDashboard />
                </ProtectedRoute>
              } />
              
              {/* Protected Routes - Admins Only */}
              <Route path="/admin/dashboard" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
            </Routes>
          </Router>
        </CartProvider>
      </AuthProvider>
    </div>
  );
}

export default App;