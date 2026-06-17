import React, { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Button from '../components/common/Button.jsx';
import './LoginPage.css';

export default function LoginPage() {
  const { login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // If already logged in (e.g. session restored on refresh), skip the form.
  if (!loading && isAuthenticated) {
    const redirectTo = location.state?.from || '/dashboard';
    return <Navigate to={redirectTo} replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setFormError('');
    const result = await login(email, password);
    setSubmitting(false);
    if (result.success) {
      navigate(location.state?.from || '/dashboard', { replace: true });
    } else {
      setFormError(result.message);
    }
  }

  return (
    <section className="login-page">
      <div className="container login-page__card">
        <h1>Client & Team Login</h1>
        <p>Sign in with your Fibreway account to access the dashboard.</p>

        <form className="login-page__form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          {formError && <p className="login-page__error">{formError}</p>}

          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign In'}
          </Button>
        </form>

        
      </div>
    </section>
  );
}
