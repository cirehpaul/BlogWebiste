import React, { useState } from 'react';
import './LoginSignup.css';
import { Link } from 'react-router-dom';
import eyeOpen from '../../assets/openeyes.png';
import eyeClose from '../../assets/closeeyes.png';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const apiBase = process.env.REACT_APP_API_URL || '';
      const res = await fetch(`${apiBase}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Login failed');
      }

      const data = await res.json();
      console.log('Login successful', data);
        // Handle successful login 
    } catch (err) {
      console.error(err);
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const isDisabled = loading || !email || !password;

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            className="login-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className="password-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              className="login-input password-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <img
              src={showPassword ? eyeOpen : eyeClose}
              alt="Toggle password"
              className="password-icon"
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="login-button" disabled={isDisabled}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="signup-text">
          Not registered yet?{' '}
          <Link to="/register" className="signup-link">Create an account</Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
