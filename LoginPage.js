import React, { useState } from 'react';
import axios from 'axios';
import { Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './design/LoginPage.css';

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setErrorMessage('');
    if (!email || !password) {
      setErrorMessage('Please enter both email and password.');
      return;
    }

    try {
      // 1. Try customer endpoint
      const customerUrl = `http://localhost:8086/api/v1/customers/login?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;
      const customerRes = await axios.get(customerUrl);
      const customerData = customerRes.data.data;

      if (customerData && customerData.email && customerData.password === password) {
        localStorage.setItem("user", JSON.stringify(customerData)); // <-- Add this
        onLogin(customerData);
        navigate('/customerdashboard');
        return;
      }

      // 2. Try shop owner endpoint
      const shopUrl = `http://localhost:8086/api/v1/shop/login?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;
      const shopRes = await axios.get(shopUrl);
      const shopData = shopRes.data.data;
      localStorage.setItem("shopId", shopData.shopId);



      if (shopData && shopData.email && shopData.password === password) {
        localStorage.setItem("user", JSON.stringify(shopData)); // <-- Add this
        onLogin(shopData);
        navigate('/shopdashboard');
        return;
      }

      setErrorMessage('Invalid email or password.');
    } catch (error) {
      setErrorMessage('Invalid email or password.');
      console.error('Login error:', error);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    // ...your login logic...
    // Assume userData is the user object returned from backend
    if (loginSuccess) {
      localStorage.setItem("user", JSON.stringify(userData));
      onLogin(userData);
      // navigate to dashboard if needed
    } else {
      // show error
    }
  };

  // Modal handlers
  const handleRegisterClick = (e) => {
    e.preventDefault();
    setShowRegisterModal(true);
  };
  const handleCustomerRegister = () => {
    setShowRegisterModal(false);
    navigate('/register');
  };
  const handleShopOwnerRegister = () => {
    setShowRegisterModal(false);
    navigate('/shopownerregistrationpage');
  };
  const handleCloseModal = () => setShowRegisterModal(false);

  return (
    <div className="login-page">
      {/* Left Side Image */}
      <div className="login-image"></div>

      {/* Right Side Form */}
      <div className="login-form">
        <h2>Sign in to your account</h2>
        {errorMessage && <div className="error-message">{errorMessage}</div>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="password-container">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff /> : <Eye />}
          </span>
        </div>

        <button className="login-button" onClick={handleLogin}>Login</button>

        <p className="registration-link">
          Don't have an account? <a href="#" onClick={handleRegisterClick}>Register here</a>
        </p>
        <p className="forgot-password-link">
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>
      </div>

      {/* Registration Modal */}
      {showRegisterModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Register as</h3>
            <p className="modal-subtitle">Choose your account type</p>
            <div className="modal-buttons">
              <button onClick={handleCustomerRegister}>Customer</button>
              <button onClick={handleShopOwnerRegister}>Shop Owner</button>
            </div>
            <button className="modal-cancel" onClick={handleCloseModal}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default LoginPage;
<li className="py-1 px-2" style={{ cursor: "pointer" }} onClick={() => { setUserMenuOpen(false); navigate('/login'); }}>User Login</li>
