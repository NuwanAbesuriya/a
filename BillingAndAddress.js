import React, { useState } from "react";
import { FaHome, FaBriefcase } from "react-icons/fa";

function BillingAndAddress() {
  const [showEdit, setShowEdit] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    province: "",
    district: "",
    city: "",
    street: "",
    landmark: "",
    address: "",
    label: "HOME"
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleLabel = label => setForm({ ...form, label });

  return (
    <div style={{ background: "#f7f9fa", minHeight: "100vh", padding: "32px 0" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", gap: "32px" }}>
        {/* Left: Order Summary */}
        <div style={{ flex: 1 }}>
          <div style={{
            background: "#fff",
            borderRadius: "8px",
            padding: "32px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
          }}>
            <h4 style={{ marginBottom: "18px" }}>Order Summary</h4>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
              <span>Items Total (1 Items)</span>
              <span>Rs. 425</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
              <span>Delivery Fee</span>
              <span>Rs. 280</span>
            </div>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "24px",
              fontWeight: "bold",
              color: "#e47a17",
              fontSize: "1.2rem"
            }}>
              <span>Total:</span>
              <span>Rs. 705</span>
            </div>
            <div style={{ color: "#888", fontSize: "0.95rem", marginBottom: "18px" }}>
              VAT included, where applicable
            </div>
            <button
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: "8px",
                border: "none",
                background: "#ff6f1a",
                color: "#fff",
                fontWeight: "bold",
                fontSize: "1.2rem",
                cursor: "pointer"
              }}
            >
              Proceed to Pay
            </button>
          </div>
        </div>
        {/* Right: Shipping & Billing */}
        <div style={{ flex: 2 }}>
          <div style={{
            background: "#fff",
            borderRadius: "8px",
            padding: "24px",
            marginBottom: "24px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            position: "relative"
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <h4>Shipping & Billing</h4>
              <button
                style={{
                  background: "none",
                  border: "none",
                  color: "#1976d2",
                  fontWeight: "bold",
                  fontSize: "1rem",
                  cursor: "pointer"
                }}
                onClick={() => setShowEdit(true)}
              >
                EDIT
              </button>
            </div>
            <div style={{ margin: "18px 0", fontWeight: "bold" }}>
              {form.fullName || "udayanga nuwan"} <span style={{ fontWeight: "normal" }}>{form.phone || "771615404"}</span>
            </div>
            <div style={{ marginBottom: "12px" }}>
              <span style={{
                background: form.label === "HOME" ? "#ff6f1a" : "#1976d2",
                color: "#fff",
                borderRadius: "6px",
                padding: "4px 12px",
                fontWeight: "bold",
                marginRight: "8px"
              }}>{form.label}</span>
              {form.address || "70/7, liviston colani, Thilakapura, Ambalangoda, Ambalangoda, Galle, Southern"}
            </div>
            <div style={{
              border: "1px dashed #1976d2",
              borderRadius: "6px",
              padding: "12px",
              color: "#1976d2",
              marginBottom: "12px",
              background: "#f7f9fa"
            }}>
              Collect your parcel at a location close to you at a fraction of the delivery fee!
            </div>
            <div style={{ color: "#888", fontSize: "0.95rem" }}>
              1 suggested collection point(s) nearby
            </div>
          </div>
          <div style={{
            background: "#fff",
            borderRadius: "8px",
            padding: "24px",
            marginBottom: "24px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
          }}>
            <h4>Package 1 of 1</h4>
            <div style={{ marginBottom: "12px", color: "#888" }}>Delivery Option</div>
            <div style={{
              border: "1.5px solid #1976d2",
              borderRadius: "8px",
              padding: "18px",
              background: "#f7f9fa",
              marginBottom: "12px"
            }}>
              <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
                <span style={{
                  display: "inline-block",
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  background: "#1976d2",
                  color: "#fff",
                  textAlign: "center",
                  fontWeight: "bold",
                  marginRight: "10px"
                }}>✓</span>
                <span style={{ fontWeight: "bold", fontSize: "1.1rem" }}>Rs. 280</span>
                <span style={{ marginLeft: "18px", color: "#888" }}>Standard</span>
              </div>
              <div style={{ color: "#888", fontSize: "0.98rem" }}>Get by 18-20 Sep</div>
            </div>
          </div>
        </div>
      </div>
      {/* Edit Popup */}
      {showEdit && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, width: "100vw", height: "100vh",
          background: "rgba(0,0,0,0.18)",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 9999
        }}>
          <div style={{
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
            padding: "40px 48px",
            width: "800px",
            maxWidth: "98vw",
            position: "relative"
          }}>
            <button
              style={{
                position: "absolute",
                top: "18px",
                right: "24px",
                background: "none",
                border: "none",
                fontSize: "2rem",
                color: "#888",
                cursor: "pointer"
              }}
              onClick={() => setShowEdit(false)}
              title="Close"
            >&times;</button>
            <h2 style={{ marginBottom: "32px" }}>Add new shipping Address</h2>
            <form>
              <div style={{ display: "flex", gap: "24px", marginBottom: "18px" }}>
                <div style={{ flex: 1 }}>
                  <label>Full name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your first and last name"
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                      marginTop: "6px",
                      marginBottom: "18px"
                    }}
                  />
                  <label>Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Please enter your phone number"
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                      marginTop: "6px",
                      marginBottom: "18px"
                    }}
                  />
                  <label>Building / House No / Floor / Street</label>
                  <input
                    type="text"
                    name="street"
                    value={form.street}
                    onChange={handleChange}
                    placeholder="Please enter"
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                      marginTop: "6px",
                      marginBottom: "18px"
                    }}
                  />
                  <label>Colony / Suburb / Locality / Landmark</label>
                  <input
                    type="text"
                    name="landmark"
                    value={form.landmark}
                    onChange={handleChange}
                    placeholder="Please enter"
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                      marginTop: "6px",
                      marginBottom: "18px"
                    }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label>Province</label>
                  <select
                    name="province"
                    value={form.province}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                      marginTop: "6px",
                      marginBottom: "18px"
                    }}
                  >
                    <option value="">Please choose your province</option>
                    <option value="Western">Western</option>
                    <option value="Central">Central</option>
                    <option value="Southern">Southern</option>
                    <option value="Northern">Northern</option>
                    <option value="Eastern">Eastern</option>
                    <option value="North Western">North Western</option>
                    <option value="North Central">North Central</option>
                    <option value="Uva">Uva</option>
                    <option value="Sabaragamuwa">Sabaragamuwa</option>
                  </select>
                  <label>District</label>
                  <select
                    name="district"
                    value={form.district}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                      marginTop: "6px",
                      marginBottom: "18px"
                    }}
                  >
                    <option value="">Please choose your district</option>
                    {/* Add district options as needed */}
                  </select>
                  <label>City</label>
                  <select
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                      marginTop: "6px",
                      marginBottom: "18px"
                    }}
                  >
                    <option value="">Please choose your city</option>
                    {/* Add city options as needed */}
                  </select>
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="For Example: House# 123, Street# 123, ABC Road"
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                      marginTop: "6px",
                      marginBottom: "18px"
                    }}
                  />
                </div>
              </div>
              <div style={{ marginBottom: "24px" }}>
                <label style={{ marginBottom: "12px", display: "block" }}>Select a label for effective delivery:</label>
                <div style={{ display: "flex", gap: "32px" }}>
                  <button
                    type="button"
                    onClick={() => handleLabel("OFFICE")}
                    style={{
                      padding: "16px 32px",
                      borderRadius: "8px",
                      border: form.label === "OFFICE" ? "2px solid #1976d2" : "1px solid #ccc",
                      background: "#fff",
                      color: "#1976d2",
                      fontWeight: "bold",
                      fontSize: "1.1rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      boxShadow: form.label === "OFFICE" ? "0 2px 8px rgba(25,118,210,0.08)" : "none"
                    }}
                  >
                    <FaBriefcase /> OFFICE
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLabel("HOME")}
                    style={{
                      padding: "16px 32px",
                      borderRadius: "8px",
                      border: form.label === "HOME" ? "2px solid #ff6f1a" : "1px solid #ccc",
                      background: "#fff",
                      color: "#ff6f1a",
                      fontWeight: "bold",
                      fontSize: "1.1rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      boxShadow: form.label === "HOME" ? "0 2px 8px rgba(255,111,26,0.08)" : "none"
                    }}
                  >
                    <FaHome /> HOME
                  </button>
                </div>
              </div>
              <div style={{ display: "flex", gap: "24px", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  onClick={() => setShowEdit(false)}
                  style={{
                    padding: "12px 32px",
                    borderRadius: "8px",
                    border: "none",
                    background: "#eee",
                    color: "#333",
                    fontWeight: "bold",
                    fontSize: "1.1rem",
                    cursor: "pointer"
                  }}
                >
                  CANCEL
                </button>
                <button
                  type="button"
                  onClick={() => setShowEdit(false)}
                  style={{
                    padding: "12px 32px",
                    borderRadius: "8px",
                    border: "none",
                    background: "#0099b0",
                    color: "#fff",
                    fontWeight: "bold",
                    fontSize: "1.1rem",
                    cursor: "pointer"
                  }}
                >
                  SAVE
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default BillingAndAddress;