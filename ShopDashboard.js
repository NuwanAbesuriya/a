import React, { useEffect, useState } from 'react';
import { useNavigate, Routes, Route, useLocation } from 'react-router-dom';
import axios from 'axios';
import AddItem from './AddItem';
import AddEquipment from './AddEquipment';
import ShowItem from './ShowItem';
import ShowEquipment from './ShowEquipment';
import ShopProfile from './ShopProfile'; // Use correct casing

function ShopDashboard({ user }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [itemsCount, setItemsCount] = useState(0);
  const [equipmentCount, setEquipmentCount] = useState(0);
  const [dateTime, setDateTime] = useState(new Date());
  const [search, setSearch] = useState('');
  const [showSignOutModal, setShowSignOutModal] = useState(false);

  useEffect(() => {
    fetchCounts();
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchCounts = async () => {
    try {
      const itemsRes = await axios.get('http://localhost:8086/api/v1/item/get-all');
      setItemsCount(itemsRes.data.data ? itemsRes.data.data.length : 0);
      const eqRes = await axios.get('http://localhost:8086/api/v1/equipments/all');
      setEquipmentCount(eqRes.data.data ? eqRes.data.data.length : 0);
    } catch (err) {
      setItemsCount(0);
      setEquipmentCount(0);
    }
  };

  const shopName = user?.shopname || "My Shop";
  const city = user?.city || "Colombo";
  const userName = user?.firstname || "Shop Owner";

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', background: '#f5f6fa' }}>
      {/* Sidebar */}
      <div
        style={{
          width: '20%',
          minWidth: '220px',
          background: 'pink',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '32px 0 24px 0',
          boxShadow: '2px 0 12px rgba(0,0,0,0.07)',
          height: '100vh'
        }}
      >
        <div>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div style={{ fontWeight: 'bold', fontSize: '2rem', color: '#d1006f' }}>{shopName}</div>

            <div style={{ fontSize: '1.2rem', color: '#333', marginTop: '6px' }}>{city}</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', paddingLeft: '32px', paddingRight: '32px' }}>
            <button style={sidebarBtnStyle} onClick={() => navigate('/shopdashboard')}>Dashboard</button>
            <button style={sidebarBtnStyle} onClick={() => navigate('/shopdashboard/add-item')}>Add Items</button>
            <button style={sidebarBtnStyle} onClick={() => navigate('/shopdashboard/show-items')}>View Our Items</button>
            <button style={sidebarBtnStyle} onClick={() => navigate('/shopdashboard/add-equipment')}>Add Equipment</button>
            <button style={sidebarBtnStyle} onClick={() => navigate('/shopdashboard/show-equipment')}>View Our Equipment</button>
            <button style={sidebarBtnStyle} onClick={() => navigate('/comparison-charts')}>Comparison Charts</button>
            <button style={sidebarBtnStyle} onClick={() => navigate('/shopdashboard/shop-profile')}>User Profile</button>
          </div>
        </div>
        <div style={{ paddingLeft: '32px', paddingRight: '32px' }}>
          <hr style={{ borderTop: '2px solid #d1006f', marginBottom: '12px' }} />
          <button
            style={{
              ...sidebarBtnStyle,
              background: '#d1006f',
              color: '#fff',
              marginTop: '8px',
              maxWidth: '100%'
            }}
            onClick={() => setShowSignOutModal(true)}
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content with Routing */}
      <div style={{ flex: 1, background: '#fff', padding: '0 40px', height: '100vh', overflowY: 'auto' }}>
        {/* Top Bar with Date/Time */}
        <div style={{
          padding: '32px 0 24px 0',
          borderBottom: '1px solid #eee',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '60%',
              padding: '14px',
              borderRadius: '8px',
              border: '1.5px solid #ccc',
              fontSize: '18px'
            }}
          />
          <div style={{ textAlign: 'right', fontSize: '18px', color: '#d1006f', fontWeight: 'bold', minWidth: '180px' }}>
            {dateTime.toLocaleDateString()}<br />
            {dateTime.toLocaleTimeString()}
          </div>
        </div>
        {/* Cards Section: Only show on main dashboard route */}
        {location.pathname === '/shopdashboard' && (
          <div style={{ display: 'flex', gap: '32px', marginTop: '32px', marginBottom: '32px', justifyContent: 'flex-end' }}>
            <div style={cardStyle}>
              Total Items<br />
              <span style={{ fontSize: '2.5rem', color: '#d1006f' }}>{itemsCount}</span>
            </div>
            <div style={cardStyle}>
              Total Equipment<br />
              <span style={{ fontSize: '2.5rem', color: '#d1006f' }}>{equipmentCount}</span>
            </div>
          </div>
        )}
        {/* Render forms and tables based on route */}
        <div style={{ padding: '32px 0' }}>
          <Routes>
            {/* <Route path="/" element={<div>Welcome to your Shop Dashboard!</div>} /> */}
            <Route path="add-item" element={<AddItem />} />
            <Route path="add-equipment" element={<AddEquipment />} />
            <Route path="show-items" element={<ShowItem search={search} />} />
            <Route path="show-equipment" element={<ShowEquipment search={search} />} />
            <Route path="shop-profile" element={<ShopProfile />} />
            {/* Add more routes as needed */}
          </Routes>
        </div>
      </div>

      {/* Sign Out Confirmation Modal */}
      {showSignOutModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.35)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 9999
        }}>
          <div style={{
            background: '#fff',
            borderRadius: '16px',
            padding: '32px 48px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
            textAlign: 'center',
            minWidth: '320px'
          }}>
            <h3 style={{ marginBottom: '24px', color: '#d1006f' }}>Sign Out</h3>
            <p style={{ marginBottom: '32px', fontSize: '1.15rem' }}>Do you want to sign out?</p>
            <div style={{ display: 'flex', gap: '24px', justifyContent: 'center' }}>
              <button
                style={{
                  padding: '10px 32px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#d1006f',
                  color: '#fff',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  cursor: 'pointer'
                }}
                onClick={() => {
                  setShowSignOutModal(false);
                  navigate('/');
                }}
              >
                Yes
              </button>
              <button
                style={{
                  padding: '10px 32px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#eee',
                  color: '#333',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  cursor: 'pointer'
                }}
                onClick={() => setShowSignOutModal(false)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const sidebarBtnStyle = {
  padding: '12px 0',
  border: 'none',
  borderRadius: '8px',
  background: '#fff',
  color: '#d1006f',
  fontWeight: 'bold',
  fontSize: '16px',
  cursor: 'pointer',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  transition: 'background 0.2s, color 0.2s'
};

const cardStyle = {
  background: '#FFD600',
  color: '#333',
  borderRadius: '16px',
  boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
  padding: '32px 48px',
  minWidth: '220px',
  textAlign: 'center',
  fontWeight: 'bold',
  fontSize: '1.5rem'
};

export default ShopDashboard;