import React, { useState } from 'react';
import axios from 'axios';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './design/RegistrationPage.css';
import { useNavigate } from 'react-router-dom'; // Add this import

function RegistrationPage() {
  const [firstname, setFirstName] = useState('');
  const [lastname, setLastName] = useState('');
  const [nic, setNIC] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate(); // Add this line

  // Email validation
  const isValidEmail = (email) => {
    const allowedDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com"];
    const match = email.match(/^\S+@([a-zA-Z0-9.-]+)$/);
    if (!match) return false;
    return allowedDomains.some(domain => match[1].endsWith(domain));
  };

  const isValidMobile = (mobile) => /^\d{10}$/.test(mobile);
  const isValidNIC = (nic) => /^\d{12}$/.test(nic) || /^\d{9}[vV]$/.test(nic);

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (strength <= 2) return 'Weak';
    if (strength === 3) return 'Normal';
    if (strength === 4) return 'Strong';
  };

  const handlePasswordChange = (value) => {
    setPassword(value);
    setPasswordStrength(checkPasswordStrength(value));
  };

  const handleRegistration = async () => {
    setErrorMessage('');

    if (!firstname || !lastname || !nic || !email || !mobile || !password || !confirmPassword) {
      setErrorMessage('Please fill all fields.');
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMessage('Email must be @gmail.com, @yahoo.com, @outlook.com, @hotmail.com, or @icloud.com');
      return;
    }
    if (!isValidMobile(mobile)) {
      setErrorMessage('Mobile number must be exactly 10 digits.');
      return;
    }
    if (!isValidNIC(nic)) {
      setErrorMessage('NIC must be 12 digits or 9 digits followed by v/V.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }
    if (passwordStrength === 'Weak') {
      setErrorMessage('Password is too weak.');
      return;
    }
    if (!acceptTerms) {
      setErrorMessage('You must accept the Terms and Conditions.');
      return;
    }

    try {
      const userData = { firstname, lastname, nic, email, mobile, password };
      await axios.post('http://localhost:8086/api/v1/customers/add', userData);
      setRegistrationSuccess(true);
    } catch (error) {
      setErrorMessage('Registration failed. Try again.');
    }
  };

  if (registrationSuccess) {
    return (
      <div className="centered-container">
        <div className="success-container">
          <div className="message-box">
            <h1>Registration Successful!</h1>
            <p>Your account has been created successfully.</p>
            <button className="login-btn" onClick={() => navigate('/login')}>Go to Login Page</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="centered-container">
      <div className="registration-card">
        {/* Left side image */}
        <div className="registration-image">
          <img src="https://e1.pxfuel.com/desktop-wallpaper/831/485/desktop-wallpaper-construction-work-building-job-profession-architecture-design-and-mobile-backgrounds-construction-site.jpg" alt="Registration" />
        </div>

        {/* Right side form */}
        <div className="registration-form">
          <h2>Customer Registration</h2>

          {errorMessage && <div className="error-message">{errorMessage}</div>}

          <div className="name-row">
            <input type="text" placeholder="First Name" value={firstname} onChange={(e) => setFirstName(e.target.value)} />
            <input type="text" placeholder="Last Name" value={lastname} onChange={(e) => setLastName(e.target.value)} />
          </div>

          <input type="text" placeholder="NIC" value={nic} onChange={(e) => setNIC(e.target.value)} />
          <input type="text" placeholder="Mobile Number" value={mobile} maxLength={10} onChange={(e) => setMobile(e.target.value)} />
          <input type="email" placeholder="Email (@gmail.com, etc.)" value={email} onChange={(e) => setEmail(e.target.value)} />

          <div className="password-container">
            <input type={showPassword ? 'text' : 'password'} placeholder="Password" value={password} onChange={(e) => handlePasswordChange(e.target.value)} />
            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {password && (
            <div className="password-strength">
              <div className={`strength-bar ${passwordStrength.toLowerCase()}`}></div>
              <p className={`strength-text ${passwordStrength.toLowerCase()}`}>{passwordStrength} Password</p>
            </div>
          )}

<div className="password-container">
  <input 
    type={showConfirmPassword ? 'text' : 'password'} 
    placeholder="Confirm Password" 
    value={confirmPassword} 
    onChange={(e) => setConfirmPassword(e.target.value)} 
  />
  <span onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
  </span>
</div>


          {/* Terms */}
          <div className="terms">
            <label className="terms-label">
              <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} />
              <span className="terms-text">I accept the <a href="#">Terms and Conditions</a></span>
            </label>
          </div>

          <button onClick={handleRegistration}>Register</button>

          <p className="login-link">Already have an account? <a href="/">Login here</a></p>
        </div>
      </div>
    </div>
  );
}

export default RegistrationPage;
