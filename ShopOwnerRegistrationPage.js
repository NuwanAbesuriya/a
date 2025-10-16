import React, { useState } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import './design/ShopOwnerRegistrationPage.css';

const shopTypes = [
  "Construction Materials",
  "Cement & Concrete",
  "Steel & Metal Suppliers",
  "Wood & Timber",
  "Plumbing & Sanitary",
  "Electrical & Wiring",
  "Paints & Finishing Materials",
  "Safety Equipment & Tools",
  "Heavy Machinery & Equipment Rental",
  "Tiles & Flooring",
  "Glass & Windows",
  "Roofing & Insulation",
  "Landscaping & Outdoor Materials",
  "Other",
];

const provinces = [
  "Western", "Central", "Southern", "Northern", "Eastern",
  "North Western", "North Central", "Uva", "Sabaragamuwa",
];

const districts = [
  "Colombo","Gampaha","Kalutara","Kandy","Matale","Nuwara Eliya",
  "Galle","Matara","Hambantota","Jaffna","Kilinochchi","Mannar",
  "Vavuniya","Mullaitivu","Batticaloa","Ampara","Trincomalee",
  "Kurunegala","Puttalam","Anuradhapura","Polonnaruwa","Badulla",
  "Moneragala","Ratnapura","Kegalle",
];

function ShopOwnerRegistrationPage() {
  const [step, setStep] = useState(1);

  // Step 1
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [nic, setNIC] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordStrength, setPasswordStrength] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Step 2
  const [shopName, setShopName] = useState("");
  const [shopType, setShopType] = useState("");
  const [businessRegNo, setBusinessRegNo] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [province, setProvince] = useState("");
  const [licenseFile, setLicenseFile] = useState(null);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const navigate = useNavigate();

  // Validation functions
  const isValidEmail = (email) => {
    const allowedDomains = ["gmail.com", "yahoo.com"];
    const match = email.match(/^\S+@([a-zA-Z0-9.-]+)$/);
    if (!match) return false;
    return allowedDomains.some((domain) => match[1].endsWith(domain));
  };

  const isValidNIC = (nic) => /^\d{12}$/.test(nic) || /^\d{9}[vV]$/.test(nic);

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (strength <= 2) return "Weak";
    if (strength === 3) return "Normal";
    if (strength === 4) return "Strong";
  };

  const handlePasswordChange = (value) => {
    setPassword(value);
    setPasswordStrength(checkPasswordStrength(value));
  };

  const handleFileChange = (e) => setLicenseFile(e.target.files[0]);

  // Step 1: Next button
  const handleNext = (e) => {
    e.preventDefault();
    setErrorMessage("");
    if (!firstname || !lastname || !email || !nic || !password || !confirmPassword) {
      setErrorMessage("Please fill all fields.");
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMessage("Email must be @gmail.com or @yahoo.com");
      return;
    }
    if (!isValidNIC(nic)) {
      setErrorMessage("NIC must be 12 digits or 9 digits followed by v/V.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }
    if (passwordStrength === "Weak") {
      setErrorMessage("Password is too weak.");
      return;
    }
    setStep(2);
  };

  // Step 2: Register
  const handleRegistration = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    if (
      !shopName || !shopType || !city || !district || !province || !businessRegNo || !licenseFile
    ) {
      setErrorMessage("Please fill all shop details.");
      return;
    }
    if (!acceptTerms) {
      setErrorMessage("You must accept the Terms and Conditions.");
      return;
    }

    try {
      const formData = new FormData();
      // Create shopDto object
      const shopDto = {
        firstname,
        lastname,
        email,
        nic,
        password,
        shopRegistrationNumber: businessRegNo, // <-- match backend field name
        shopname: shopName,                    // <-- match backend field name
        shoptype: shopType,                    // <-- match backend field name
        city,
        district,
        province
      };
      formData.append("shopDto", new Blob([JSON.stringify(shopDto)], { type: "application/json" }));
      formData.append("businessRegistrationDocument", licenseFile);

      await axios.post(
        "http://localhost:8086/api/v1/shop/save",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setRegistrationSuccess(true);
    } catch (error) {
      setErrorMessage("Registration failed. Try again.");
    }
  };

  if (registrationSuccess) {
    return (
      <div className="success-page">
        <div className="success-box">
          <h1>Registration Successful!</h1>
          <p>Your shop owner account has been created successfully.</p>
          <button
            className="button"
            style={{ marginTop: "20px", padding: "12px 32px", fontSize: "16px" }}
            onClick={() => navigate('/login')}
          >
            Go to Login Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="registration-page">
      <div className="step1-container">
        <div className="form-left">
          <img
            className="left-image"
            src="https://img.freepik.com/premium-photo/happy-construction-workers-engaged-construction-work_1077802-58704.jpg"
            alt="Shop Owner"
          />
        </div>

        <form className="form-right" onSubmit={step === 1 ? handleNext : handleRegistration}>
          <h2 className="form-title">Shop Owner Registration</h2>
          {errorMessage && <div className="error-message">{errorMessage}</div>}

          {step === 1 && (
            <>
              <div className="input-row">
                <input
                  type="text"
                  placeholder="First Name"
                  value={firstname}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="input"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  value={lastname}
                  onChange={(e) => setLastName(e.target.value)}
                  className="input"
                />
              </div>
              <input
                type="email"
                placeholder="Email (@gmail.com, @yahoo.com)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
              />
              <input
                type="text"
                placeholder="NIC"
                value={nic}
                onChange={(e) => setNIC(e.target.value)}
                className="input"
              />
              <div className="password-container">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  className="input"
                />
                <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              {password && <p className={`password-strength ${passwordStrength?.toLowerCase()}`}>{passwordStrength} Password</p>}
              <div className="password-container">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input"
                />
                <span className="eye-icon" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              <button className="button" type="submit">Next</button>
            </>
          )}

          {step === 2 && (
            <>
              <input
                type="text"
                placeholder="Shop Name"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="input"
              />
              <select value={shopType} onChange={(e) => setShopType(e.target.value)} className="input">
                <option value="">Select Shop Type</option>
                {shopTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Business Registration Number"
                value={businessRegNo}
                onChange={(e) => setBusinessRegNo(e.target.value)}
                className="input"
              />
              <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="input"
              />
              <select value={district} onChange={(e) => setDistrict(e.target.value)} className="input">
                <option value="">Select District</option>
                {districts.map((d) => (<option key={d} value={d}>{d}</option>))}
              </select>
              <select value={province} onChange={(e) => setProvince(e.target.value)} className="input">
                <option value="">Select Province</option>
                {provinces.map((p) => (<option key={p} value={p}>{p}</option>))}
              </select>
              <div className="file-upload">
                <label>Business Registration Document</label>
                <input type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={handleFileChange} />
              </div>

              <div className="terms-container">
                <label className="accept-terms-label">
                  <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} />
                  <span className="terms-text">
                    I accept the <a href="#">Terms and Conditions</a>
                  </span>
                </label>
              </div>

              <button className="button" type="submit">Register</button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

export default ShopOwnerRegistrationPage;
