import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { token, role, login } = useAuth();
  const navigate = useNavigate();

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (token) {
    return <Navigate to={role === 'doctor' ? '/doctor' : '/my-appointments'} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (isRegisterMode) {
        await api.post('/auth/register', { name, email, password, phone });
        setSuccessMsg('Registration successful! Please log in with your credentials.');
        setIsRegisterMode(false);
        setPassword('');
      } else {
        const res = await api.post('/auth/login', { email, password });
        login(res.data.token, res.data.user);
        navigate(res.data.user.role === 'doctor' ? '/doctor' : '/my-appointments');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand-badge">MediSlot Clinic</div>
          <h1>{isRegisterMode ? 'Create Patient Account' : 'Welcome Back'}</h1>
          <p>
            {isRegisterMode
              ? 'Register to book and manage your clinic appointments.'
              : 'Sign in to access your MediSlot appointment dashboard.'}
          </p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {successMsg && <div className="alert alert-success">{successMsg}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {isRegisterMode && (
            <>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number (10 digits)</label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9876543210"
                  pattern="\d{10}"
                  required
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading
              ? 'Please wait...'
              : isRegisterMode
                ? 'Register as Patient'
                : 'Login'}
          </button>
        </form>

        <div className="auth-footer">
          {isRegisterMode ? (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  setIsRegisterMode(false);
                  setError('');
                }}
              >
                Login here
              </button>
            </p>
          ) : (
            <p>
              New patient?{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  setIsRegisterMode(true);
                  setError('');
                  setSuccessMsg('');
                }}
              >
                Create an account
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

