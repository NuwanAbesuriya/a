import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaRegEdit, FaRegTrashAlt, FaSave, FaTimes } from 'react-icons/fa';
import axios from 'axios';

function ShowEquipment({ search }) {
  const [equipmentList, setEquipmentList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});
  const [editImage, setEditImage] = useState(null);
  const [message, setMessage] = useState("");
  const [modal, setModal] = useState({ show: false, type: "", equipment: null });
  const navigate = useNavigate();

  useEffect(() => {
    fetchEquipment();
  }, []);

  const fetchEquipment = async () => {
    try {
      const shopId = Number(localStorage.getItem("shopId"));
      const response = await axios.get(`http://localhost:8086/api/v1/equipments/shop/${shopId}`);
      setEquipmentList(response.data.data);
    } catch (error) {
      console.error('Error fetching equipment:', error);
    }
  };

  // Show modal for edit confirmation
  const handleEditClick = (equipment) => {
    setModal({ show: true, type: "edit", equipment });
  };

  // Show modal for delete confirmation
  const handleDeleteClick = (equipment) => {
    setModal({ show: true, type: "delete", equipment });
  };

  // Confirm edit
  const confirmEdit = () => {
    setEditId(modal.equipment.equipmentId);
    setEditData({ ...modal.equipment });
    setEditImage(null);
    setModal({ show: false, type: "", equipment: null });
  };

  // Confirm delete
  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:8086/api/v1/equipments/delete/${modal.equipment.equipmentId}`);
      fetchEquipment();
      setMessage("Equipment deleted successfully!");
    } catch (error) {
      setMessage("Error deleting equipment.");
    }
    setModal({ show: false, type: "", equipment: null });
  };

  const handleImageChange = (e) => {
    setEditImage(e.target.files[0]);
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleEditCancel = () => {
    setEditId(null);
    setEditData({});
    setEditImage(null);
  };

  const handleEditSave = async () => {
    try {
      const formData = new FormData();
      formData.append(
        "equipmentDto",
        new Blob([JSON.stringify(editData)], { type: "application/json" })
      );
      if (editImage) {
        formData.append("imageFile", editImage);
      }
      await axios.put(
        `http://localhost:8086/api/v1/equipments/update/${editId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setEditId(null);
      setEditData({});
      setEditImage(null);
      fetchEquipment();
      setMessage("Equipment updated successfully!");
    } catch (error) {
      setMessage("Error updating equipment.");
    }
  };

  // Filter equipment based on search
  const filteredEquipment = equipmentList.filter(eq =>
    (eq.equipmentName || '').toLowerCase().includes(search.toLowerCase()) ||
    (eq.itemBrand || '').toLowerCase().includes(search.toLowerCase()) ||
    (eq.equipmentDescription || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-4">All Equipment</h2>
      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Name</th>
              <th>Description</th>
              <th>Category</th> {/* Add this column */}
              <th>Brand</th>
              <th>Quantity</th>
              <th>Rate/Day</th>
              <th>Deposit Amount</th>
              <th>Discount</th>
              <th>Availability</th>
              <th>COD</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEquipment.map((equipment) => (
              <tr key={equipment.equipmentId}>
                <td>{equipment.equipmentId}</td>
                <td>
                  <img
                    src={
                      equipment.imageUrl
                        ? equipment.imageUrl
                        : equipment.images && equipment.images.length > 0 && equipment.images[0].imageUrl
                        ? equipment.images[0].imageUrl
                        : 'https://mdbootstrap.com/img/Photos/Others/placeholder.jpg'
                    }
                    alt={equipment.equipmentName}
                    style={{ width: 40, height: 40, borderRadius: 4, objectFit: "cover" }}
                  />
                  {editId === equipment.equipmentId && (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      style={{ marginTop: 8 }}
                    />
                  )}
                </td>
                <td>
                  {editId === equipment.equipmentId ? (
                    <input
                      type="text"
                      name="equipmentName"
                      value={editData.equipmentName}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    equipment.equipmentName
                  )}
                </td>
                <td>
                  {editId === equipment.equipmentId ? (
                    <input
                      type="text"
                      name="equipmentDescription"
                      value={editData.equipmentDescription}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    equipment.equipmentDescription
                  )}
                </td>
                <td>
                  {editId === equipment.equipmentId ? (
                    <select
                      name="catogery"
                      value={editData.catogery}
                      onChange={handleEditChange}
                      className="form-control"
                    >
                      <option value="Heavy Machinery">Heavy Machinery</option>
                      <option value="Concrete & Earthwork Equipment">Concrete & Earthwork Equipment</option>
                      <option value="Lifting & Access Equipment">Lifting & Access Equipment</option>
                      <option value="Power & Utility Equipment">Power & Utility Equipment</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : (
                    equipment.catogery
                  )}
                </td>
                <td>
                  {editId === equipment.equipmentId ? (
                    <input
                      type="text"
                      name="itemBrand"
                      value={editData.itemBrand}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    equipment.itemBrand
                  )}
                </td>
                <td>
                  {editId === equipment.equipmentId ? (
                    <input
                      type="number"
                      name="equipmentQty"
                      value={editData.equipmentQty}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    equipment.equipmentQty
                  )}
                </td>
                <td>
                  {editId === equipment.equipmentId ? (
                    <input
                      type="number"
                      name="equipmentRatePerDay"
                      value={editData.equipmentRatePerDay}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    `RS.${equipment.equipmentRatePerDay}`
                  )}
                </td>
                <td>
                  {editId === equipment.equipmentId ? (
                    <input
                      type="number"
                      name="equipmentDepositAmount"
                      value={editData.equipmentDepositAmount}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    `RS.${equipment.equipmentDepositAmount}`
                  )}
                </td>
                <td>
                  {editId === equipment.equipmentId ? (
                    <input
                      type="number"
                      name="discount"
                      value={editData.discount}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    `${equipment.discount}%`
                  )}
                </td>
                <td>
                  {editId === equipment.equipmentId ? (
                    <select
                      name="equipmentAvailability"
                      value={editData.equipmentAvailability}
                      onChange={handleEditChange}
                      className="form-control"
                    >
                      <option value="AVAILABLE">AVAILABLE</option>
                      <option value="RENTED">RENTED</option>
                      <option value="UNDER_MAINTENANCE">UNDER_MAINTENANCE</option>
                      <option value="OUT_OF_SERVICE">OUT_OF_SERVICE</option>
                      <option value="RESERVED">RESERVED</option>
                      <option value="IN_USE">IN_USE</option>
                      <option value="RETURNED">RETURNED</option>
                    </select>
                  ) : (
                    equipment.equipmentAvailability
                  )}
                </td>
                <td>
                  {editId === equipment.equipmentId ? (
                    <select
                      name="cod"
                      value={editData.cod}
                      onChange={handleEditChange}
                      className="form-control"
                    >
                      <option value="Available">AVAILABLE</option>
                      <option value="Non-Available">NON-AVAILABLE</option>
                    </select>
                  ) : (
                    equipment.cod
                  )}
                </td>
                <td>
                  {editId === equipment.equipmentId ? (
                    <>
                      <button
                        className="btn btn-link p-1"
                        title="Save"
                        onClick={handleEditSave}
                      >
                        <FaSave size={16} color="#28a745" />
                      </button>
                      <button
                        className="btn btn-link p-1"
                        title="Cancel"
                        onClick={handleEditCancel}
                      >
                        <FaTimes size={16} color="#e53935" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="btn btn-link p-1"
                        title="Edit"
                        onClick={() => handleEditClick(equipment)}
                      >
                        <FaRegEdit size={16} color="#1976d2" />
                      </button>
                      <button
                        className="btn btn-link p-1"
                        title="Delete"
                        onClick={() => handleDeleteClick(equipment)}
                      >
                        <FaRegTrashAlt size={16} color="#e53935" />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Confirmation Modal for Edit/Delete */}
      {modal.show && (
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
            <h4 style={{ marginBottom: '24px', color: '#1976d2' }}>
              {modal.type === "edit"
                ? "Do you want to edit this equipment?"
                : "Do you want to delete this equipment?"}
            </h4>
            <div style={{ display: 'flex', gap: '24px', justifyContent: 'center' }}>
              <button
                style={{
                  padding: '10px 32px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#1976d2',
                  color: '#fff',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  cursor: 'pointer'
                }}
                onClick={modal.type === "edit" ? confirmEdit : confirmDelete}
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
                onClick={() => setModal({ show: false, type: "", equipment: null })}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Message Modal */}
      {message && (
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
            <h4 style={{ marginBottom: '24px', color: '#1976d2' }}>{message}</h4>
            <button
              style={{
                padding: '10px 32px',
                borderRadius: '8px',
                border: 'none',
                background: '#1976d2',
                color: '#fff',
                fontWeight: 'bold',
                fontSize: '1rem',
                cursor: 'pointer'
              }}
              onClick={() => setMessage("")}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShowEquipment;
