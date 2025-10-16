import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={styles.centeredContainer}>
      <div style={styles.dashboardContainer}>
        <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>Welcome to the System Dashboard</h2>
        <div style={styles.cardContainer}>
          <div style={styles.card} onClick={() => navigate('/admin-login')}>
            <h3>Admin Login</h3>
            <p>Login with your generated password</p>
          </div>
          <div style={styles.card} onClick={() => navigate('/register-customer')}>
            <h3>Customer Registration</h3>
            <p>Register as a customer</p>
          </div>
          <div style={styles.card} onClick={() => navigate('/register-shopowner')}>
            <h3>Shop Owner Registration</h3>
            <p>Register as a shop owner</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  centeredContainer: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f5f6fa'
  },
  dashboardContainer: {
    background: '#fff',
    padding: '32px 24px',
    borderRadius: '10px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    width: '100%',
    maxWidth: '500px'
  },
  cardContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  card: {
    background: '#e9ecef',
    borderRadius: '8px',
    padding: '18px',
    cursor: 'pointer',
    boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
    transition: 'background 0.2s',
    textAlign: 'center',
    fontSize: '17px',
    fontWeight: '500',
    color: '#333'
  }
};

export default Dashboard;
