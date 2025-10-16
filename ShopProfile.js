import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaRegEdit, FaSave, FaTimes } from "react-icons/fa";

function ShopProfile() {
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({});
  const [error, setError] = useState("");
  const [editLicense, setEditLicense] = useState(null);

  useEffect(() => {
    fetchShop();
  }, []);

  const fetchShop = async () => {
    try {
      const res = await axios.get("http://localhost:8086/api/v1/shop/all");
      setShop(res.data.data[0]);
      setEditData(res.data.data[0]);
      setLoading(false);
    } catch (err) {
      setError("Failed to load shop profile.");
      setLoading(false);
    }
  };

  const handleEditClick = () => setEditMode(true);
  const handleEditCancel = () => {
    setEditMode(false);
    setEditData(shop);
    setEditLicense(null);
  };
  const handleEditChange = (e) => setEditData({ ...editData, [e.target.name]: e.target.value });
  const handleLicenseChange = (e) => setEditLicense(e.target.files[0]);

  const handleEditSave = async () => {
    try {
      const shopDto = {
        firstname: editData.firstname,
        lastname: editData.lastname,
        email: editData.email,
        nic: editData.nic,
        shopRegistrationNumber: editData.shopRegistrationNumber,
        shopname: editData.shopname,
        shoptype: editData.shoptype,
        city: editData.city,
        district: editData.district,
        province: editData.province
      };
      const formData = new FormData();
      formData.append("shopDto", new Blob([JSON.stringify(shopDto)], { type: "application/json" }));
      if (editLicense) {
        formData.append("businessRegistrationDocument", editLicense);
      }
      const res = await axios.post("http://localhost:8086/api/v1/shop/update", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setShop(res.data.data ? res.data.data : res.data); // adjust based on backend response
      setEditMode(false);
      setEditLicense(null);
      fetchShop();
    } catch (err) {
      setError("Failed to update shop profile.");
    }
  };

  if (loading) return <div>Loading profile...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div style={{ minHeight: "100vh", background: "#f7f9fa" }}>
      {/* Background image */}
      <div
        style={{
          width: "100%",
          height: "20vh",
          backgroundImage: "url('https://marketplace.canva.com/EAE72jfknRM/2/0/800w/canva-yellow-and-black-online-shop-business-logo-EsIyS2cpG3Q.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div style={{
        display: "flex",
        maxWidth: "1200px",
        margin: "0 auto",
        marginTop: "-80px",
        background: "#fff",
        borderRadius: "24px",
        boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
        padding: "48px",
        gap: "48px",
        position: "relative"
      }}>
        {/* Left: Profile photo and details */}
        <div style={{ flex: 2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
            <img
              src="https://marketplace.canva.com/EAE72jfknRM/2/0/800w/canva-yellow-and-black-online-shop-business-logo-EsIyS2cpG3Q.jpg"
              alt="Shop Logo"
              style={{
                width: "160px",
                height: "160px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "6px solid #FFD600",
                boxShadow: "0 2px 12px rgba(0,0,0,0.08)"
              }}
            />
            <div>
              <h2 style={{ fontWeight: "bold", marginBottom: "8px" }}>
                {editMode ? (
                  <input
                    type="text"
                    name="shopname"
                    value={editData.shopname}
                    onChange={handleEditChange}
                    style={{ fontSize: "2rem", fontWeight: "bold" }}
                  />
                ) : (
                  shop.shopname
                )}
                <button
                  style={{ marginLeft: "16px", background: "none", border: "none", cursor: "pointer" }}
                  onClick={editMode ? handleEditSave : handleEditClick}
                  title={editMode ? "Save" : "Edit"}
                >
                  {editMode ? <FaSave size={22} color="#28a745" /> : <FaRegEdit size={22} color="#d1006f" />}
                </button>
                {editMode && (
                  <button
                    style={{ marginLeft: "8px", background: "none", border: "none", cursor: "pointer" }}
                    onClick={handleEditCancel}
                    title="Cancel"
                  >
                    <FaTimes size={22} color="#e53935" />
                  </button>
                )}
              </h2>
              <div style={{ fontSize: "1.2rem", color: "#555" }}>
                {editMode ? (
                  <input
                    type="text"
                    name="city"
                    value={editData.city}
                    onChange={handleEditChange}
                  />
                ) : (
                  shop.city
                )}
              </div>
            </div>
          </div>
          <div style={{ marginTop: "32px" }}>
            <h3>Main Details</h3>
            <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "12px 24px", marginTop: "16px" }}>
              <span>Email:</span>
              {shop.email}
              <span>NIC:</span>
              {shop.nic}
              <span>Shop Type:</span>
              {editMode ? (
                <input type="text" name="shoptype" value={editData.shoptype} onChange={handleEditChange} />
              ) : (
                shop.shoptype
              )}
              <span>Business Reg No:</span>
              {editMode ? (
                <input type="text" name="shopRegistrationNumber" value={editData.shopRegistrationNumber} onChange={handleEditChange} />
              ) : (
                shop.shopRegistrationNumber
              )}
              <span>District:</span>
              {editMode ? (
                <input type="text" name="district" value={editData.district} onChange={handleEditChange} />
              ) : (
                shop.district
              )}
              <span>Province:</span>
              {editMode ? (
                <input type="text" name="province" value={editData.province} onChange={handleEditChange} />
              ) : (
                shop.province
              )}
            </div>
          </div>
        </div>
        {/* Right: License file image */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img
            src={
              shop.licenseFileUrl
                ? shop.licenseFileUrl
                : shop.licenseFiles && shop.licenseFiles.length > 0 && shop.licenseFiles[0].imageUrl
                ? shop.licenseFiles[0].imageUrl
                : "https://mdbootstrap.com/img/Photos/Others/placeholder.jpg"
            }
            alt="License File"
            style={{
              width: 220,
              height: 300,
              objectFit: "cover",
              borderRadius: 16,
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
              border: "4px solid #FFD600"
            }}
          />
          {editMode && (
            <input
              type="file"
              accept="image/*"
              onChange={handleLicenseChange}
              style={{ marginLeft: 16 }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ShopProfile;