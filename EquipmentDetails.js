import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaArrowLeft, FaStar } from "react-icons/fa";

function EquipmentDetails() {
  const { equipmentId } = useParams();
  const [equipment, setEquipment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addCartMsg, setAddCartMsg] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEquipment();
    // eslint-disable-next-line
  }, [equipmentId]);

  const fetchEquipment = async () => {
    try {
      const res = await axios.get(`http://localhost:8086/api/v1/equipments/${equipmentId}`);
      setEquipment(res.data.data);
      setMainImage(res.data.data.imageUrl || "https://mdbootstrap.com/img/Photos/Others/placeholder.jpg");
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user.id || user.userId;

  const handleAddToCart = async () => {
    if (!userId) {
      alert("Please log in to add items to cart.");
      return;
    }
    try {
      await axios.post(`http://localhost:8086/api/cart/${userId}/add`, {
        equipmentId: equipment.equipmentId,
        qty: quantity
      });
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 2000);
    } catch (err) {
      alert("Failed to add equipment to cart!");
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!equipment) return <div>Equipment not found.</div>;

  const images = [equipment.imageUrl].filter(Boolean);

  return (
    <div style={{ background: "#f5f6fa", minHeight: "100vh", padding: "32px 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", gap: "32px" }}>
        {/* Left: Images */}
        <div style={{ flex: 1, background: "#fff", borderRadius: "16px", padding: "32px", boxShadow: "0 4px 24px rgba(0,0,0,0.10)" }}>
          <button
            onClick={() => navigate('/customerdashboard')}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              marginBottom: "16px",
              fontSize: "1.5rem",
              color: "#1976d2"
            }}
            title="Back to Dashboard"
          >
            <FaArrowLeft />
          </button>
          <img
            src={mainImage}
            alt={equipment.equipmentName}
            style={{
              width: "320px",
              height: "320px",
              objectFit: "cover",
              borderRadius: "12px",
              marginBottom: "18px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
              transition: "transform 0.3s cubic-bezier(.25,.8,.25,1)",
              cursor: "zoom-in"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.6)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          />
          <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`thumb-${idx}`}
                style={{
                  width: "60px",
                  height: "60px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  border: mainImage === img ? "2px solid #1976d2" : "2px solid #eee",
                  cursor: "pointer"
                }}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Center: Equipment Info */}
        <div style={{ flex: 2, background: "#fff", borderRadius: "16px", padding: "32px", boxShadow: "0 4px 24px rgba(0,0,0,0.10)" }}>
          <h2 style={{ fontWeight: "bold", marginBottom: "12px" }}>{equipment.equipmentName}</h2>
          <div style={{ color: "#555", marginBottom: "8px" }}>
            <FaStar color="#FFD600" /> <span style={{ fontWeight: "bold" }}>4.7</span> Ratings 87
          </div>
          <div style={{ marginBottom: "8px" }}>
            <b>Brand:</b> {equipment.itemBrand || "No Brand"}
          </div>
          <div style={{ marginBottom: "18px", fontSize: "1.1rem" }}>
            {equipment.equipmentDescription}
          </div>
          <div style={{ fontSize: "2rem", color: "#d1006f", fontWeight: "bold", marginBottom: "8px" }}>
            Rs. {equipment.equipmentRatePerDay}
          </div>
          <div style={{ color: "#28a745", fontWeight: "bold", marginBottom: "18px" }}>
            Rate Per Day
          </div>

          <div style={{ marginBottom: "18px" }}>
            <b>Deposit Amount:</b> Rs. {equipment.equipmentDepositAmount}
          </div>
          <div style={{ marginBottom: "18px" }}>
            <b>Availability:</b> {equipment.equipmentAvailability}
          </div>
          <div style={{ marginBottom: "18px" }}>
            <b>Available Quantity:</b> {equipment.equipmentQty}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <span><b>Quantity:</b></span>
            <button
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              style={{
                width: "24px",
                height: "24px",
                padding: "0",
                fontSize: "1.2rem",
                borderRadius: "4px",
                border: "1px solid #ccc",
                background: "#eee",
                color: "#222",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer"
              }}
            >
              <span style={{ color: "#222", fontWeight: "bold", fontSize: "1.1rem" }}>-</span>
            </button>
            <input
              type="number"
              value={quantity}
              min={1}
              max={equipment.equipmentQty}
              onChange={e => setQuantity(Math.max(1, Math.min(equipment.equipmentQty, Number(e.target.value))))}
              style={{
                width: "48px",
                height: "48px",
                textAlign: "center",
                fontSize: "1.1rem",
                borderRadius: "4px",
                border: "1px solid #ccc"
              }}
            />
            <button
              onClick={() => setQuantity(q => Math.min(equipment.equipmentQty, q + 1))}
              style={{
                width: "24px",
                height: "24px",
                padding: "0",
                fontSize: "1.2rem",
                borderRadius: "4px",
                border: "1px solid #ccc",
                background: "#eee",
                color: "#222",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer"
              }}
            >
              <span style={{ color: "#222", fontWeight: "bold", fontSize: "1.1rem" }}>+</span>
            </button>
          </div>
          <div style={{ display: "flex", gap: "18px" }}>
            <button
              style={{
                padding: "12px 32px",
                borderRadius: "8px",
                border: "none",
                background: "#1976d2",
                color: "#fff",
                fontWeight: "bold",
                fontSize: "1.1rem",
                cursor: equipment.equipmentAvailability === "OUT_OF_STOCK" ? "not-allowed" : "pointer",
                opacity: equipment.equipmentAvailability === "OUT_OF_STOCK" ? 0.6 : 1
              }}
              disabled={equipment.equipmentAvailability === "OUT_OF_STOCK"}
            >
              Rent Now
            </button>
            <button
              style={{
                padding: "12px 32px",
                borderRadius: "8px",
                border: "none",
                background: "#ff9800",
                color: "#fff",
                fontWeight: "bold",
                fontSize: "1.1rem",
                cursor: equipment.equipmentAvailability === "OUT_OF_STOCK" ? "not-allowed" : "pointer",
                opacity: equipment.equipmentAvailability === "OUT_OF_STOCK" ? 0.6 : 1
              }}
              disabled={equipment.equipmentAvailability === "OUT_OF_STOCK"}
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
          {addCartMsg && (
            <div style={{
              marginTop: "16px",
              color: "#28a745",
              fontWeight: "bold",
              fontSize: "1.1rem"
            }}>
              {addCartMsg}
            </div>
          )}
        </div>

        {/* Right: Equipment Details */}
        <div style={{ flex: 1, background: "#fff", borderRadius: "16px", padding: "32px", boxShadow: "0 4px 24px rgba(0,0,0,0.10)", minWidth: "280px" }}>
          <div style={{ marginBottom: "24px" }}>
            <b>Rental Options</b>
            <div style={{ marginTop: "8px", color: "#555" }}>
              Rate/Day <span style={{ float: "right" }}>Rs. {equipment.equipmentRatePerDay}</span>
            </div>
            <div style={{ marginTop: "8px", color: "#555" }}>
              Deposit <span style={{ float: "right" }}>Rs. {equipment.equipmentDepositAmount}</span>
            </div>
          </div>
          <div style={{ marginTop: "8px", color: "#e41717ff" }}>---------------------------------</div>

          <div style={{ marginBottom: "24px" }}>
            <b>Return & Policy</b>
            <div style={{ marginTop: "8px", color: "#555" }}>
              Easy return within 14 days
            </div>
            <div style={{ marginTop: "8px", color: "#555" }}>
              Deposit refund after inspection
            </div>
          </div>
          <div style={{ marginTop: "8px", color: "#e41717ff" }}>---------------------------------</div>

          <div style={{ marginBottom: "24px" }}>
            <b>Equipment Info</b>
            <div style={{ marginTop: "8px", color: "#555" }}>
              <b>Status:</b> {equipment.equipmentAvailability}
            </div>
            <div style={{ marginTop: "8px", color: "#555" }}>
              <b>Available:</b> {equipment.equipmentQty} units
            </div>
          </div>
        </div>
      </div>
      {showPopup && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, width: "100vw", height: "100vh",
          background: "rgba(0,0,0,0.2)",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 9999
        }}>
          <div style={{
            background: "#fff",
            padding: "32px 48px",
            borderRadius: "16px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
            fontSize: "1.3rem",
            color: "#28a745",
            fontWeight: "bold",
            textAlign: "center"
          }}>
            Equipment added to cart successfully!
          </div>
        </div>
      )}
    </div>
  );
}

export default EquipmentDetails;