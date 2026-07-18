import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Providers
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider } from './context/AppContext';

// Database
import { seedDatabase } from './database/seed';

// Layout
import MainLayout from './components/layout/MainLayout';

// Pages
import Login from './pages/auth/Login';
import DashboardRouter from './pages/dashboard/DashboardRouter';
import ShipmentList from './pages/shipments/ShipmentList';
import ShipmentTracking from './pages/shipments/ShipmentTracking';
import OrderList from './pages/orders/OrderList';
import CustomerList from './pages/customers/CustomerList';
import SupplierList from './pages/suppliers/SupplierList';
import ProductList from './pages/products/ProductList';
import WarehouseList from './pages/warehouses/WarehouseList';
import DocumentCenter from './pages/documents/DocumentCenter';
import NotificationCenter from './pages/notifications/NotificationCenter';
import AnalyticsDashboard from './pages/analytics/AnalyticsDashboard';
import ReportsPage from './pages/reports/ReportsPage';
import SupportTickets from './pages/support/SupportTickets';
import UserManagement from './pages/users/UserManagement';
import AuditLogs from './pages/audit/AuditLogs';
import SettingsPage from './pages/settings/SettingsPage';

/* ─── Splash Screen ────────────────────────────────────────────────────────── */
function SplashScreen() {
  return (
    <div className="splash-screen">
      <div className="splash-content">
        <img src="/logo.svg" alt="ShipFlow" className="splash-logo" />
        <div className="splash-text">ShipFlow</div>
        <div className="splash-subtext">Initializing platform...</div>
        <div className="splash-loader">
          <div className="splash-loader-bar" />
        </div>
      </div>
    </div>
  );
}

/* ─── Protected Route ──────────────────────────────────────────────────────── */
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <SplashScreen />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

/* ─── Public Route (redirect if logged in) ─────────────────────────────────── */
function PublicRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <SplashScreen />;
  if (user) return <Navigate to="/" replace />;
  return children;
}

/* ─── App Routes ───────────────────────────────────────────────────────────── */
function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />

      {/* Protected — all under MainLayout */}
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/" element={<DashboardRouter />} />
        <Route path="/shipments" element={<ShipmentList />} />
        <Route path="/tracking" element={<ShipmentTracking />} />
        <Route path="/orders" element={<OrderList />} />
        <Route path="/customers" element={<CustomerList />} />
        <Route path="/suppliers" element={<SupplierList />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/warehouses" element={<WarehouseList />} />
        <Route path="/documents" element={<DocumentCenter />} />
        <Route path="/notifications" element={<NotificationCenter />} />
        <Route path="/analytics" element={<AnalyticsDashboard />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/support" element={<SupportTickets />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/audit-logs" element={<AuditLogs />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

/* ─── Main App ─────────────────────────────────────────────────────────────── */
export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    seedDatabase()
      .then(() => setReady(true))
      .catch((err) => {
        console.error('Seed error:', err);
        setReady(true); // Continue anyway
      });
  }, []);

  if (!ready) return <SplashScreen />;

  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppProvider>
            <AppRoutes />
            <Toaster
              position="top-right"
              toastOptions={{
                className: 'toast-custom',
                duration: 4000,
                style: {
                  background: 'var(--bg-card-solid)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-lg)',
                },
              }}
            />
          </AppProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
