import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaArrowRight,
  FaPlus,
  FaTools,
  FaChartLine,
  FaBoxOpen,
  FaList,
  FaClipboardList,
  FaTruck
} from 'react-icons/fa';

function DashboardSeller({ user }) {
  const navigate = useNavigate();
  const currentDate = new Date();
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const currentMonth = months[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();

  return (
    <div className="dashboard-container" style={{
      backgroundColor: "#f5f8fa",
      minHeight: "100vh",
      width: "100vw",
      padding: "20px",
      fontFamily: "'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    }}>
      {/* Top Navigation Bar */}
      <div className="navbar" style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "40px"
      }}>
        <div className="logo">
          <h2 style={{ margin: 0, color: "#333" }}>
            <span style={{ color: "#444", fontWeight: "bold" }}>Construct.</span>Ease
          </h2>
        </div>
        <div className="search-container" style={{ flex: 1, maxWidth: "400px", margin: "0 20px" }}>
          <input
            type="text"
            placeholder="Search something"
            style={{
              width: "100%",
              padding: "10px 15px",
              borderRadius: "50px",
              border: "none",
              backgroundColor: "#fff",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          />
        </div>
        <div className="user-profile">
          <img
            src={user?.profilePic || "https://via.placeholder.com/40"}
            alt="Profile"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              objectFit: "cover"
            }}
          />
        </div>
      </div>

      {/* Welcome Section */}
      <div className="welcome-section" style={{ marginBottom: "30px" }}>
        <h1 style={{
          fontWeight: "bold",
          fontSize: "2.2rem",
          color: "#333",
          marginBottom: "10px"
        }}>
          Welcome back <span style={{ marginLeft: "5px" }}>👋</span>
        </h1>
        <p style={{ color: "#666", fontSize: "1.1rem" }}>
          {user?.firstname || "Seller"}, here's your construction inventory dashboard
        </p>
      </div>

      {/* Activities Section */}
      <div className="section-row" style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <div className="section" style={{ flex: 1 }}>
          <div className="section-header" style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px"
          }}>
            <h2 style={{ margin: 0, fontSize: "1.5rem", color: "#333" }}>Add Your Items and Equipments</h2>
          </div>

          {/* FIRST ROW */}
          <div className="activities-row" style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
            {/* Add Items Activity Box */}
            <div className="activity-box" style={{
              flex: 1,
              backgroundColor: "#e0f7fa",
              borderRadius: "12px",
              padding: "20px",
              cursor: "pointer",
              position: "relative",
              minHeight: "150px"
            }} onClick={() => navigate('/add-item')}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h3 style={{ margin: 0, color: "#006064" }}>Add Items</h3>
                <div className="rating" style={{
                  backgroundColor: "#fff",
                  borderRadius: "20px",
                  padding: "3px 10px",
                  fontSize: "0.8rem",
                  fontWeight: "bold"
                }}>
                  <span>⭐</span>
                </div>
              </div>
              <p style={{ color: "#00838f", marginTop: "10px" }}>
                Add construction materials to your inventory
              </p>
              <div className="activity-profile-icons" style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                display: "flex"
              }}>
                <div style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  backgroundColor: "#b2ebf2",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <FaPlus />
                </div>
              </div>
              <div style={{
                position: "absolute",
                bottom: "20px",
                right: "20px"
              }}>
                <FaArrowRight style={{ color: "#006064" }} />
              </div>
            </div>

            {/* Equipment Management Box */}
            <div className="activity-box" style={{
              flex: 1,
              backgroundColor: "#ffecb3",
              borderRadius: "12px",
              padding: "20px",
              cursor: "pointer",
              position: "relative",
              minHeight: "150px"
            }} onClick={() => navigate('/add-equipment')}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h3 style={{ margin: 0, color: "#ff8f00" }}>Equipment</h3>
                <div className="rating" style={{
                  backgroundColor: "#fff",
                  borderRadius: "20px",
                  padding: "3px 10px",
                  fontSize: "0.8rem",
                  fontWeight: "bold"
                }}>
                  <span>⭐</span>
                </div>
              </div>
              <p style={{ color: "#ff6f00", marginTop: "10px" }}>
                Add your new construction equipment
              </p>
              <div className="activity-profile-icons" style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                display: "flex"
              }}>
                <div style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  backgroundColor: "#ffe082",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <FaTools />
                </div>
              </div>
              <div style={{
                position: "absolute",
                bottom: "20px",
                right: "20px"
              }}>
                <FaArrowRight style={{ color: "#ff8f00" }} />
              </div>
            </div>
          </div>

          {/* SECOND ROW */}
          <div className="activities-row" style={{ display: "flex", gap: "20px" }}>
            {/* View Items Activity Box */}
            <div
              className="activity-box"
              style={{
                flex: 1,
                backgroundColor: "#fce4ec",
                borderRadius: "12px",
                padding: "20px",
                cursor: "pointer",
                position: "relative",
                minHeight: "150px"
              }}
              onClick={() => navigate("/show-items")}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h3 style={{ margin: 0, color: "#ad1457" }}>Items</h3>
                <div className="rating" style={{
                  backgroundColor: "#fff",
                  borderRadius: "20px",
                  padding: "3px 10px",
                  fontSize: "0.8rem",
                  fontWeight: "bold"
                }}>
                  <span>⭐</span>
                </div>
              </div>
              <p style={{ color: "#ad1457", marginTop: "10px" }}>
                Track Your Item Inventory
              </p>
              <div className="activity-profile-icons" style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                display: "flex"
              }}>
                <div style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  backgroundColor: "#f8bbd0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <FaTruck />
                </div>
              </div>
              <div style={{
                position: "absolute",
                bottom: "20px",
                right: "20px"
              }}>
                <FaArrowRight style={{ color: "#ad1457" }} />
              </div>
            </div>

            {/* View Equipment Activity Box */}
            <div
              className="activity-box"
              style={{
                flex: 1,
                backgroundColor: "#ede7f6",
                borderRadius: "12px",
                padding: "20px",
                cursor: "pointer",
                position: "relative",
                minHeight: "150px"
              }}
              onClick={() => navigate("/show-equipment")}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h3 style={{ margin: 0, color: "#512da8" }}>Equipments</h3>
                <div className="rating" style={{
                  backgroundColor: "#fff",
                  borderRadius: "20px",
                  padding: "3px 10px",
                  fontSize: "0.8rem",
                  fontWeight: "bold"
                }}>
                  <span>⭐</span>
                </div>
              </div>
              <p style={{ color: "#512da8", marginTop: "10px" }}>
                Track Your Equipment Inventory
              </p>
              <div className="activity-profile-icons" style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                display: "flex"
              }}>
                <div style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  backgroundColor: "#d1c4e9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <FaClipboardList />
                </div>
              </div>
              <div style={{
                position: "absolute",
                bottom: "20px",
                right: "20px"
              }}>
                <FaArrowRight style={{ color: "#512da8" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Inventory overview, analytics, recent activity... */}
        <div className="section" style={{ flex: 1 }}>
          <div className="section-header" style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px"
          }}>
            <h2 style={{ margin: 0, fontSize: "1.5rem", color: "#333" }}>Inventory overview</h2>
          </div>

          <div className="calendar-box" style={{
            backgroundColor: "#fff",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
              <h3 style={{ margin: 0 }}>{`${currentMonth} ${currentYear}`}</h3>
              <div style={{ display: "flex", gap: "10px" }}>
                <button style={{ border: "none", background: "none", cursor: "pointer" }}>❮</button>
                <button style={{ border: "none", background: "none", cursor: "pointer" }}>❯</button>
              </div>
            </div>

            <div className="stat-boxes" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                backgroundColor: "#f1f5f9",
                padding: "10px 15px",
                borderRadius: "8px"
              }}>
                <span>Total Stock Items</span>
                <span style={{ fontWeight: "bold" }}>137</span>
              </div>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                backgroundColor: "#f1f5f9",
                padding: "10px 15px",
                borderRadius: "8px"
              }}>
                <span>Low Stock Alerts</span>
                <span style={{ fontWeight: "bold", color: "#e53935" }}>12</span>
              </div>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                backgroundColor: "#f1f5f9",
                padding: "10px 15px",
                borderRadius: "8px"
              }}>
                <span>Equipment Available</span>
                <span style={{ fontWeight: "bold" }}>28</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Section */}
      <div className="analytics-section" style={{ marginBottom: "30px" }}>
        <div className="section-header" style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px"
        }}>
          <h2 style={{ margin: 0, fontSize: "1.5rem", color: "#333" }}>Inventory progress</h2>
        </div>
        <div className="analytics-boxes" style={{ display: "flex", gap: "20px" }}>
          {/* Completed Box */}
          <div className="analytics-box" style={{
            flex: 1,
            backgroundColor: "#e8f5e9",
            borderRadius: "12px",
            padding: "20px",
            position: "relative"
          }}>
            <h3 style={{ margin: 0, marginBottom: "10px", color: "#388e3c" }}>In Stock</h3>
            <p style={{ fontSize: "2.5rem", fontWeight: "bold", margin: 0, color: "#2e7d32" }}>18</p>
            <div style={{ position: "absolute", right: "20px", bottom: "20px" }}>
              <FaBoxOpen size={24} color="#81c784" />
            </div>
          </div>
          {/* Score Box */}
          <div className="analytics-box" style={{
            flex: 1,
            backgroundColor: "#fff8e1",
            borderRadius: "12px",
            padding: "20px",
            position: "relative"
          }}>
            <h3 style={{ margin: 0, marginBottom: "10px", color: "#ffa000" }}>Orders</h3>
            <p style={{ fontSize: "2.5rem", fontWeight: "bold", margin: 0, color: "#ff8f00" }}>12</p>
            <div style={{ position: "absolute", right: "20px", bottom: "20px" }}>
              <FaList size={24} color="#ffca28" />
            </div>
          </div>
          {/* Active Box */}
          <div className="analytics-box" style={{
            flex: 1,
            backgroundColor: "#e3f2fd",
            borderRadius: "12px",
            padding: "20px",
            position: "relative"
          }}>
            <h3 style={{ margin: 0, marginBottom: "10px", color: "#1976d2" }}>Sales</h3>
            <p style={{ fontSize: "2.5rem", fontWeight: "bold", margin: 0, color: "#1565c0" }}>11</p>
            <div style={{ position: "absolute", right: "20px", bottom: "20px" }}>
              <FaChartLine size={24} color="#64b5f6" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="recent-activity" style={{
        backgroundColor: "#fff",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
      }}>
        <h3 style={{ marginTop: 0, marginBottom: "20px" }}>Recent Inventory Activities</h3>
        <div className="activity-list">
          <div className="activity-item" style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px 0",
            borderBottom: "1px solid #eee"
          }}>
            <div>
              <p style={{ margin: "0 0 5px 0", fontWeight: "bold" }}>Cement added to stock</p>
              <p style={{ margin: 0, color: "#666", fontSize: "0.9rem" }}>5 hours ago</p>
            </div>
            <span style={{ color: "#4caf50" }}>+50 units</span>
          </div>
          <div className="activity-item" style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px 0",
            borderBottom: "1px solid #eee"
          }}>
            <div>
              <p style={{ margin: "0 0 5px 0", fontWeight: "bold" }}>Excavator maintenance</p>
              <p style={{ margin: 0, color: "#666", fontSize: "0.9rem" }}>Yesterday</p>
            </div>
            <span style={{ color: "#ff9800" }}>Completed</span>
          </div>
          <div className="activity-item" style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px 0"
          }}>
            <div>
              <p style={{ margin: "0 0 5px 0", fontWeight: "bold" }}>Steel rods inventory update</p>
              <p style={{ margin: 0, color: "#666", fontSize: "0.9rem" }}>2 days ago</p>
            </div>
            <span style={{ color: "#f44336" }}>-25 units</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardSeller;
