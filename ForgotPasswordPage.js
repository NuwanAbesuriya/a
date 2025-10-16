
import React, { useState } from 'react';
import axios from 'axios';

function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [nic, setNIC] = useState('');
  const [otp, setOTP] = useState('');
  const [sentOTP, setSentOTP] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState('');

  // Helper validation
  const isValidEmailOrPhone = (value) => {
    // Email: must end with @gmail.com or @yahoo.com
    const emailRegex = /^\S+@(gmail|yahoo)\.com$/;
    // Phone: exactly 10 digits
    const phoneRegex = /^\d{10}$/;
    return emailRegex.test(value) || phoneRegex.test(value);
  };
  const isValidNIC = (nic) => {
    return (/^\d{12}$/.test(nic) || /^\d{9}[vV]$/.test(nic));
  };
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

  // Step 1: Request OTP
  const handleSendOTP = async () => {
    setErrorMessage('');
    setSuccessMessage('');
    if (!emailOrPhone || !nic) {
      setErrorMessage('Please enter your email/phone and NIC.');
      return;
    }
    if (!isValidEmailOrPhone(emailOrPhone)) {
      setErrorMessage('Enter a valid email (@gmail.com/@yahoo.com) or 10-digit phone number.');
      return;
    }
    if (!isValidNIC(nic)) {
      setErrorMessage('NIC must be 12 digits or 9 digits followed by v/V.');
      return;
    }
    try {
      // Replace with your API endpoint for sending OTP
      await axios.post('http://localhost:9090/api/v1/customer/send-otp', { emailOrPhone, nic });
      setSentOTP(true);
      setStep(2);
      setSuccessMessage('OTP sent to your email or phone.');
    } catch (error) {
      setErrorMessage('Failed to send OTP. Please check your details.');
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOTP = async () => {
    setErrorMessage('');
    setSuccessMessage('');
    if (!otp || !/^\d{4}$/.test(otp)) {
      setErrorMessage('Enter the 4-digit OTP.');
      return;
    }
    try {
      // Replace with your API endpoint for verifying OTP
      await axios.post('http://localhost:9090/api/v1/customer/verify-otp', { emailOrPhone, nic, otp });
      setStep(3);
      setSuccessMessage('OTP verified. You can now reset your password.');
    } catch (error) {
      setErrorMessage('Invalid OTP. Please try again.');
    }
  };

  // Step 3: Reset Password
  const handleResetPassword = async () => {
    setErrorMessage('');
    setSuccessMessage('');
    if (!password || !confirmPassword) {
      setErrorMessage('Please enter and confirm your new password.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }
    if (checkPasswordStrength(password) === 'Weak') {
      setErrorMessage('Password is too weak.');
      return;
    }
    try {
      // Replace with your API endpoint for resetting password
      await axios.post('http://localhost:9090/api/v1/customer/reset-password', { emailOrPhone, nic, password });
      setSuccessMessage('Password reset successful! You can now log in.');
      setStep(4);
    } catch (error) {
      setErrorMessage('Failed to reset password. Try again.');
    }
  };

  return (
    <div className='centered-container'>
      <div className="forgot-password-container">
        <h2>Forgot Your Password?</h2>

        {errorMessage && (
          <div style={{ color: 'red', marginBottom: '10px', textAlign: 'center' }}>
            {errorMessage}
          </div>
        )}
        {successMessage && (
          <div style={{ color: 'green', marginBottom: '10px', textAlign: 'center' }}>
            {successMessage}
          </div>
        )}

        {step === 1 && (
          <>
            <div className="input-container">
              <input
                type="text"
                placeholder="Email or Phone Number"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
              />
            </div>
            <div className="input-container">
              <input
                type="text"
                placeholder="NIC"
                value={nic}
                onChange={(e) => setNIC(e.target.value)}
              />
            </div>
            <button className="send-button" type="button" onClick={handleSendOTP}>
              Send OTP
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="input-container">
              <input
                type="text"
                placeholder="Enter 4-digit OTP"
                value={otp}
                onChange={(e) => setOTP(e.target.value)}
                maxLength={4}
              />
            </div>
            <button className="send-button" type="button" onClick={handleVerifyOTP}>
              Verify OTP
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <div className="input-container">
              <input
                type="password"
                placeholder="New Password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setPasswordStrength(checkPasswordStrength(e.target.value)); }}
              />
            </div>
            {password && (
              <div style={{ marginBottom: '10px', textAlign: 'center' }}>
                <div
                  style={{
                    width: '100%',
                    height: '8px',
                    backgroundColor:
                      passwordStrength === 'Weak' ? 'red' :
                      passwordStrength === 'Normal' ? 'orange' : 'green',
                    borderRadius: '5px'
                  }}
                />
                <p style={{ marginTop: '5px', color: passwordStrength === 'Weak' ? 'red' : passwordStrength === 'Normal' ? 'orange' : 'green' }}>
                  {passwordStrength} Password
                </p>
              </div>
            )}
            <div className="input-container">
              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <button className="send-button" type="button" onClick={handleResetPassword}>
              Reset Password
            </button>
          </>
        )}

        {step === 4 && (
          <div style={{ color: 'green', marginBottom: '10px', textAlign: 'center' }}>
            Password reset successful! <a href="/">Login here</a>
          </div>
        )}
      </div>
    </div>
  );
}

export default ForgotPasswordPage;