import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, User, Phone, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SeoHead from '../components/SeoHead';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = mode === 'login' ? await login(form.email, form.password) : await register(form);
      if (user.role === 'admin' || user.role === 'agent') {
        navigate('/admin');
      } else {
        navigate('/properties');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: '460px' }}>
      <SeoHead title="Login & Admin Portal | Property" />

      <div className="card rounded-4 border shadow-lg overflow-hidden">
        <div className="bg-brand-navy text-white text-center p-4">
          <ShieldCheck size={38} className="mx-auto text-brand-gold" />
          <h3 className="fw-bold mt-2 mb-1">{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h3>
          <p className="small text-white-50 mb-0">
            Sign in to access saved properties or the Admin CRM Dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-4 d-grid gap-3">
          {error && <div className="alert alert-danger py-2 small mb-0">{error}</div>}

          {mode === 'register' && (
            <>
              <div>
                <label className="form-label small fw-semibold mb-1">Full Name</label>
                <div className="input-group">
                  <span className="input-group-text bg-white"><User size={15} /></span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="form-control"
                  />
                </div>
              </div>
              <div>
                <label className="form-label small fw-semibold mb-1">Phone Number</label>
                <div className="input-group">
                  <span className="input-group-text bg-white"><Phone size={15} /></span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="form-control"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="form-label small fw-semibold mb-1">Email Address</label>
            <div className="input-group">
              <span className="input-group-text bg-white"><Mail size={15} /></span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="admin@property.com"
                className="form-control"
              />
            </div>
          </div>

          <div>
            <label className="form-label small fw-semibold mb-1">Password</label>
            <div className="input-group">
              <span className="input-group-text bg-white"><Lock size={15} /></span>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="form-control"
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn btn-brand-navy w-100 rounded-3 py-2">
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Register Account'}
          </button>

          <div className="bg-light border rounded-3 p-3 small text-muted">
            <strong className="text-brand-navy d-block mb-1">Demo Admin Credentials:</strong>
            <div>Email: <code>admin@property.com</code></div>
            <div>Password: <code>Admin@123</code></div>
          </div>

          <p className="text-center small text-muted mb-0">
            {mode === 'login' ? "Don't have an account? " : 'Already registered? '}
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="btn btn-link btn-sm fw-bold text-brand-navy p-0"
            >
              {mode === 'login' ? 'Create Account' : 'Sign In'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
