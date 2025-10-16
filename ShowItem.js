import React, { useEffect, useState } from 'react';
import { FaRegEdit, FaRegTrashAlt, FaSave, FaTimes } from 'react-icons/fa';
import axios from 'axios';

function ShowItem({ search }) {
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});
  const [editImage, setEditImage] = useState(null);
  const [message, setMessage] = useState("");
  const [modal, setModal] = useState({ show: false, type: "", item: null });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const shopId = Number(localStorage.getItem("shopId")) || 2;
      const response = await axios.get(`http://localhost:8086/api/v1/item/shop/${shopId}`);
      setItems(response.data.data);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };

  // Show modal for edit confirmation
  const handleEditClick = (item) => {
    setModal({ show: true, type: "edit", item });
  };

  // Show modal for delete confirmation
  const handleDeleteClick = (item) => {
    setModal({ show: true, type: "delete", item });
  };

  // Confirm edit
  const confirmEdit = () => {
    setEditId(modal.item.itemId);
    setEditData({ ...modal.item });
    setEditImage(null);
    setModal({ show: false, type: "", item: null });
  };

  // Confirm delete
  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:8086/api/v1/item/delete/${modal.item.itemId}`);
      fetchItems();
      setMessage("Item deleted successfully!");
    } catch (error) {
      setMessage("Error deleting item.");
    }
    setModal({ show: false, type: "", item: null });
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setEditImage(e.target.files[0]);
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
        "itemDto",
        new Blob([JSON.stringify(editData)], { type: "application/json" })
      );
      if (editImage) {
        formData.append("imageFile", editImage);
      }
      await axios.put(
        `http://localhost:8086/api/v1/item/update/${editId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setEditId(null);
      setEditData({});
      setEditImage(null);
      fetchItems();
      setMessage("Item updated successfully!");
    } catch (error) {
      setMessage("Error updating item.");
    }
  };

  // Filter items based on search
  const filteredItems = items.filter(item =>
    (item.itemName || '').toLowerCase().includes(search.toLowerCase()) ||
    (item.itemBrand || '').toLowerCase().includes(search.toLowerCase()) ||
    (item.itemDescription || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-4">All Items</h2>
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
              <th>Supplier Price</th>
              <th>Selling Price</th>
              <th>Discount</th>
              <th>Availability</th>
              <th>COD</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => (
              <tr key={item.itemId}>
                <td>{item.itemId}</td>
                <td>
                  <img
                    src={
                      item.imageUrl
                        ? item.imageUrl
                        : item.images && item.images.length > 0 && item.images[0].imageUrl
                        ? item.images[0].imageUrl
                        : 'https://mdbootstrap.com/img/Photos/Others/placeholder.jpg'
                    }
                    alt={item.itemName || item.equipmentName || item.name}
                    style={{ width: "96px", height: "96px", objectFit: "cover", borderRadius: "8px" }}
                  />
                  {editId === item.itemId && (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      style={{ marginTop: 8 }}
                    />
                  )}
                </td>
                <td>
                  {editId === item.itemId ? (
                    <input
                      type="text"
                      name="itemName"
                      value={editData.itemName}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    item.itemName
                  )}
                </td>
                <td>
                  {editId === item.itemId ? (
                    <input
                      type="text"
                      name="itemDescription"
                      value={editData.itemDescription}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    item.itemDescription
                  )}
                </td>
                <td>
                  {editId === item.itemId ? (
                    <select
                      name="Category"
                      value={editData.catogery}
                      onChange={handleEditChange}
                      className="form-control"
                    >
                      <option value="Building Materials">Building Materials</option>
                      <option value="Electrical & Lighting">Electrical & Lighting</option>
                      <option value="Plumbing & Sanitary">Plumbing & Sanitary</option>
                      <option value="Finishing Materials">Finishing Materials</option>
                      <option value="Safety & Site Essentials">Safety & Site Essentials</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : (
                    item.catogery
                  )}
                </td>
                <td>
                  {editId === item.itemId ? (
                    <input
                      type="text"
                      name="itemBrand"
                      value={editData.itemBrand}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    item.itemBrand
                  )}
                </td>
                <td>
                  {editId === item.itemId ? (
                    <input
                      type="number"
                      name="itemQty"
                      value={editData.itemQty}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    item.itemQty
                  )}
                </td>
                <td>
                  {editId === item.itemId ? (
                    <input
                      type="number"
                      name="supplierPrice"
                      value={editData.supplierPrice}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    `RS.${item.supplierPrice}`
                  )}
                </td>
                <td>
                  {editId === item.itemId ? (
                    <input
                      type="number"
                      name="sellingPrice"
                      value={editData.sellingPrice}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    `RS.${item.sellingPrice}`
                  )}
                </td>
                <td>
                  {editId === item.itemId ? (
                    <input
                      type="number"
                      name="discount"
                      value={editData.discount}
                      onChange={handleEditChange}
                      className="form-control"
                    />
                  ) : (
                    `${item.discount}%`
                  )}
                </td>
                <td>
                  {editId === item.itemId ? (
                    <select
                      name="availabilityStatus"
                      value={editData.availabilityStatus}
                      onChange={handleEditChange}
                      className="form-control"
                    >
                      <option value="AVAILABLE">AVAILABLE</option>
                      <option value="OUT_OF_STOCK">OUT_OF_STOCK</option>
                      <option value="UNDER_MAINTENANCE">UNDER_MAINTENANCE</option>
                    </select>
                  ) : (
                    item.availabilityStatus
                  )}
                </td>
                <td>
                  {editId === item.itemId ? (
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
                    item.cod
                  )}
                </td>
                <td>
                  {editId === item.itemId ? (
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
                        onClick={() => handleEditClick(item)}
                      >
                        <FaRegEdit size={16} color="#1976d2" />
                      </button>
                      <button
                        className="btn btn-link p-1"
                        title="Delete"
                        onClick={() => handleDeleteClick(item)}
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
                ? "Do you want to edit this item?"
                : "Do you want to delete this item?"}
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
                onClick={() => setModal({ show: false, type: "", item: null })}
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

export default ShowItem;
