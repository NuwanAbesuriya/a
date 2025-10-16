import React, { useState } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

function AddItemPage({ user, onBack }) {
  const initialState = {
    itemName: "",
    itemDescription: "",
    itemBrand: "",
    itemQty: "",
    supplierPrice: "",
    sellingPrice: "",
    availabilityStatus: "AVAILABLE",
    itemImages: [],
    catogery: "", // <-- added category to initial state
  };

  const [form, setForm] = useState(initialState);
  const [imagePreview, setImagePreview] = useState(null);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Get shopId from localStorage (set after login)
  const shopId = Number(localStorage.getItem("shopId")); // <-- convert to number

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setForm({ ...form, itemImages: files });
    if (files.length > 0) {
      setImagePreview(URL.createObjectURL(files[0]));
    } else {
      setImagePreview(null);
    }
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (
      !form.itemName ||
      !form.itemDescription ||
      !form.itemBrand ||
      !form.itemQty ||
      !form.supplierPrice ||
      !form.sellingPrice ||
      !form.availabilityStatus ||
      !form.itemImages.length ||
      !form.catogery // <-- check for category
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (isNaN(form.itemQty) || Number(form.itemQty) <= 0) {
      setError("Quantity must be a positive number.");
      return;
    }
    if (isNaN(form.supplierPrice) || Number(form.supplierPrice) < 0) {
      setError("Supplier price must be a non-negative number.");
      return;
    }
    if (isNaN(form.sellingPrice) || Number(form.sellingPrice) < 0) {
      setError("Selling price must be a non-negative number.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append(
        "itemDto",
        new Blob(
          [
            JSON.stringify({
              ...form,
              imageUrl: "",
              shopId: shopId, // <-- changed from 2 to dynamic shopId
            }),
          ],
          { type: "application/json" }
        )
      );
      formData.append("imageFile", form.itemImages[0]);

      await axios.post("http://localhost:8086/api/v1/item/save", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setSuccess("Item added successfully!");
      setError("");
      setForm(initialState);
      setImagePreview(null);

      if (onBack) onBack();
    } catch (err) {
      setError("Failed to add item. " + (err?.response?.data?.message || err.message));
      setSuccess("");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-10">
          <div className="card p-4 shadow-sm border rounded-4">
            <h2 className="text-center mb-4">Add New Item</h2>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  {/* Left column fields */}
                  <div className="mb-3">
                    <label className="form-label">Item Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="itemName"
                      value={form.itemName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <input
                      type="text"
                      className="form-control"
                      name="itemDescription"
                      value={form.itemDescription}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Brand</label>
                    <input
                      type="text"
                      className="form-control"
                      name="itemBrand"
                      value={form.itemBrand}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Quantity</label>
                    <input
                      type="number"
                      className="form-control"
                      name="itemQty"
                      value={form.itemQty}
                      onChange={handleChange}
                      min="1"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Supplier Price</label>
                    <input
                      type="number"
                      className="form-control"
                      name="supplierPrice"
                      value={form.supplierPrice}
                      onChange={handleChange}
                      min="0"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Selling Price</label>
                    <input
                      type="number"
                      className="form-control"
                      name="sellingPrice"
                      value={form.sellingPrice}
                      onChange={handleChange}
                      min="0"
                      required
                    />
                  </div>

  
                </div>
                <div className="col-md-6">

                  {/* Right column fields */}
                  <div className="mb-3 text-center">
                                      <div className="mb-3">
                    <label className="form-label">Availability Status</label>
                    <select
                      className="form-control"
                      name="availabilityStatus"
                      value={form.availabilityStatus}
                      onChange={handleChange}
                      required
                    >
                      <option value="AVAILABLE">Available</option>
                      <option value="OUT_OF_STOCK">Out of Stock</option>
                    </select>
                  </div>
                                    <div className="mb-3">
                    <label className="form-label">Category</label>
                    <select
                      className="form-control"
                      name="catogery"
                      value={form.catogery}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="Building Materials">Building Materials</option>
                      <option value="Electrical & Lighting">Electrical & Lighting</option>
                      <option value="Plumbing & Sanitary">Plumbing & Sanitary</option>
                      <option value="Finishing Materials">Finishing Materials</option>
                      <option value="Safety & Site Essentials">Safety & Site Essentials</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                    <label className="form-label">Item Image</label>
                    <div className="mb-3">
                      {imagePreview ? (
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="rounded shadow"
                          style={{
                            width: "110px",
                            height: "110px",
                            objectFit: "cover",
                            border: "1px solid #ddd",
                          }}
                        />
                      ) : (
                        <img
                          src="https://mdbootstrap.com/img/Photos/Others/placeholder.jpg"
                          alt="Preview"
                          className="rounded shadow"
                          style={{
                            width: "110px",
                            height: "110px",
                            objectFit: "cover",
                            border: "1px solid #ddd",
                          }}
                        />
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control"
                      onChange={handleImageChange}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="text-center mt-4">
                <button type="submit" className="btn btn-success px-5">
                  Save Item
                </button>
              </div>
              {error && <div className="alert alert-danger mt-3">{error}</div>}
              {success && <div className="alert alert-success mt-3">{success}</div>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddItemPage;
