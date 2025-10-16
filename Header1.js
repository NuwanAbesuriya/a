import React, { useState } from 'react';
import { FaShoppingCart, FaUser, FaHeart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Header1({ user, isUserMenuOpen, setUserMenuOpen, toggleUserMenu, userMenuRef, handleAboutUsClick, handleContactUsClick, onLogout }) {
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user"); // Clear user from localStorage
    setShowLogoutConfirm(false);
    setUserMenuOpen(false);
    navigate('/login');
  };

  return (
    <header style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "0 32px", display: "flex", alignItems: "center", height: "72px", justifyContent: "space-between" }}>
      <div style={{ fontWeight: "bold", fontSize: "2rem", color: "#222" }}>Construct.Ease</div>
      <nav style={{ display: "flex", alignItems: "center", gap: "32px" }}>
        <span style={{ fontWeight: "bold", color: "#222", cursor: "pointer" }}>Shops</span>
        <span style={{ color: "#222", cursor: "pointer" }}>Items</span>
        <span style={{ color: "#222", cursor: "pointer" }}>Equipments</span>
        <span style={{ color: "#222", cursor: "pointer" }} onClick={handleAboutUsClick}>About Us</span>
        <span style={{ color: "#222", cursor: "pointer" }} onClick={handleContactUsClick}>Contact Us</span>
      </nav>
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <input type="text" placeholder="Search" style={{ padding: "8px 18px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1rem" }} />
        <FaHeart style={{ fontSize: "1.5rem", cursor: "pointer" }} />
        <FaShoppingCart style={{ fontSize: "1.5rem", cursor: "pointer" }} onClick={() => navigate("/addtocart")} />
        {/* Show Sign In / Sign Up if not logged in */}
        {!user || !user.firstname ? (
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              style={{
                padding: "6px 18px",
                borderRadius: "6px",
                border: "2px solid #1976d2",
                background: "#fff",
                color: "#1976d2",
                fontWeight: "bold",
                cursor: "pointer"
              }}
              onClick={() => navigate("/login")}
            >
              Sign In
            </button>
            <button
              style={{
                padding: "6px 18px",
                borderRadius: "6px",
                border: "2px solid #ff6f1a",
                background: "#fff",
                color: "#ff6f1a",
                fontWeight: "bold",
                cursor: "pointer"
              }}
              onClick={() => navigate("/register")}
            >
              Sign Up
            </button>
          </div>
        ) : (
          <>
            <FaUser
              style={{ fontSize: "1.5rem", cursor: "pointer" }}
              onClick={() => navigate("/customerdashboard")}
            />
            <span style={{ color: "black", marginLeft: "8px" }}>
              Hello {user.firstname}
            </span>
            <button
              style={{
                padding: "6px 18px",
                borderRadius: "6px",
                border: "2px solid #e41717",
                background: "#fff",
                color: "#e41717",
                fontWeight: "bold",
                cursor: "pointer",
                marginLeft: "10px"
              }}
              onClick={onLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Header1;