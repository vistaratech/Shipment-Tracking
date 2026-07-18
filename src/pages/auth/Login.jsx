import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLES, ROLE_LABELS, ROLE_COLORS } from '../../config/roles';

const DEMO_ACCOUNTS = [
  { email: 'superadmin@shipflow.com', password: 'admin123', role: ROLES.SUPER_ADMIN },
  { email: 'admin@shipflow.com', password: 'admin123', role: ROLES.ADMIN },
  { email: 'supplier@shipflow.com', password: 'demo123', role: ROLES.CN_SUPPLIER },
  { email: 'cnwarehouse@shipflow.com', password: 'demo123', role: ROLES.CN_WAREHOUSE },
  { email: 'shipping@shipflow.com', password: 'demo123', role: ROLES.SHIPPING_AGENT },
  { email: 'customs@shipflow.com', password: 'demo123', role: ROLES.CUSTOMS },
  { email: 'inwarehouse@shipflow.com', password: 'demo123', role: ROLES.IN_WAREHOUSE },
  { email: 'sales@shipflow.com', password: 'demo123', role: ROLES.SALES },
  { email: 'delivery@shipflow.com', password: 'demo123', role: ROLES.DELIVERY },
  { email: 'customer@shipflow.com', password: 'demo123', role: ROLES.CUSTOMER },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  function handleDemoLogin(account) {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
  }

  return (
    <div className="login-page">
      {/* Hero Side */}
      <div className="login-hero">
        <div className="login-hero-bg" />
        <div className="login-hero-content">
          <div style={{ fontSize: 80, marginBottom: 'var(--space-xl)' }}>🌏</div>
          <h1 className="login-hero-title">
            Track Every<br />Shipment.<br />Globally.
          </h1>
          <p className="login-hero-subtitle">
            Enterprise-grade China-to-India import management with real-time 3D tracking, multi-role collaboration, and AI-powered analytics.
          </p>

          {/* Floating animated elements */}
          <div style={{ position: 'absolute', top: '15%', left: '10%', opacity: 0.3, fontSize: 48, animation: 'float 8s ease-in-out infinite' }}>🚢</div>
          <div style={{ position: 'absolute', top: '25%', right: '15%', opacity: 0.2, fontSize: 40, animation: 'float 6s ease-in-out infinite 1s' }}>✈️</div>
          <div style={{ position: 'absolute', bottom: '20%', left: '20%', opacity: 0.25, fontSize: 36, animation: 'float 7s ease-in-out infinite 2s' }}>🏭</div>
          <div style={{ position: 'absolute', bottom: '15%', right: '10%', opacity: 0.2, fontSize: 44, animation: 'float 9s ease-in-out infinite 0.5s' }}>📦</div>
        </div>
      </div>

      {/* Form Side */}
      <div className="login-form-side">
        <div className="login-form-wrapper">
          <div className="login-logo-row">
            <img src="/logo.svg" alt="ShipFlow" />
            <span>ShipFlow</span>
          </div>

          <h2 className="login-title">Welcome back</h2>
          <p className="login-subtitle">Sign in to your account to continue</p>

          {error && (
            <div className="login-error">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-tertiary)',
                    padding: 4,
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary login-btn"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Demo Accounts */}
          <div className="login-demo-accounts">
            <div className="login-demo-title">Quick Demo Login</div>
            <div className="login-demo-grid">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  className="login-demo-btn"
                  onClick={() => handleDemoLogin(acc)}
                  type="button"
                >
                  <span className="dot" style={{ background: ROLE_COLORS[acc.role] }} />
                  {ROLE_LABELS[acc.role]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
