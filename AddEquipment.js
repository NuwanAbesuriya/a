import React, { useState } from "react";
import axios from "axios";

const initialState = {
  equipmentName: "",
  equipmentDescription: "",
  itemBrand: "",
  equipmentQty: "",
  equipmentRatePerDay: "",
  equipmentDepositAmount: "",
  equipmentAvailability: "AVAILABLE",
  equipmentImages: [],
  catogery: "", // <-- Use 'catogery' here
};

function AddEquipment() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [wasValidated, setWasValidated] = useState(false);
  const [imagePreviews, setImagePreviews] = useState([]);

  // Validate fields
  const validate = () => {
    const errs = {};
    if (!form.equipmentName) errs.equipmentName = "Equipment name is required";
    if (!form.equipmentDescription) errs.equipmentDescription = "Description is required";
    if (!form.itemBrand) errs.itemBrand = "Brand is required";
    if (!form.equipmentQty || isNaN(form.equipmentQty) || form.equipmentQty <= 0)
      errs.equipmentQty = "Quantity must be a positive number";
    if (!form.equipmentRatePerDay || isNaN(form.equipmentRatePerDay) || form.equipmentRatePerDay < 0)
      errs.equipmentRatePerDay = "Rate per day must be a non-negative number";
    if (!form.equipmentDepositAmount || isNaN(form.equipmentDepositAmount) || form.equipmentDepositAmount < 0)
      errs.equipmentDepositAmount = "Deposit amount must be a non-negative number";
    if (!form.equipmentImages || form.equipmentImages.length === 0)
      errs.equipmentImages = "Please select at least one image";
    if (!form.catogery) errs.catogery = "Category is required"; // <-- Use 'catogery' here
    return errs;
  };

  // Handle text/number input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // Handle multiple image selection and preview
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setForm({ ...form, equipmentImages: files });
    setErrors({ ...errors, equipmentImages: "" });
    setImagePreviews(files.map(file => URL.createObjectURL(file)));
  };

  // Submit form with all images
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setWasValidated(true);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    try {
      const formData = new FormData();
      const shopId = Number(localStorage.getItem("shopId"));
      formData.append(
        "equipmentDto",
        new Blob(
          [
            JSON.stringify({
              ...form,
              imageUrl: "",
              shopId: shopId,
            }),
          ],
          { type: "application/json" }
        )
      );
      if (form.equipmentImages.length > 0) {
        formData.append("imageFile", form.equipmentImages[0]);
      }
      await axios.post(
        "http://localhost:8086/api/v1/equipments/save",
        formData
      );
      setSuccess("Equipment added successfully!");
      setForm(initialState);
      setImagePreviews([]);
    } catch (error) {
      setSuccess("Failed to add equipment. Please try again.");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow border-0">
            <div className="card-body">
              <h2 className="mb-4 text-center">Add New Equipment</h2>
              <form
                onSubmit={handleSubmit}
                className={`needs-validation ${wasValidated ? "was-validated" : ""}`}
                noValidate
                encType="multipart/form-data"
              >
                <div className="row">
                  {/* Left: Form fields */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Equipment Name</label>
                      <input
                        type="text"
                        name="equipmentName"
                        value={form.equipmentName}
                        onChange={handleChange}
                        className={`form-control ${wasValidated && errors.equipmentName ? "is-invalid" : ""}`}
                        required
                      />
                      <div className="invalid-feedback">{errors.equipmentName || "Please enter the equipment name."}</div>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Description</label>
                      <input
                        type="text"
                        name="equipmentDescription"
                        value={form.equipmentDescription}
                        onChange={handleChange}
                        className={`form-control ${wasValidated && errors.equipmentDescription ? "is-invalid" : ""}`}
                        required
                      />
                      <div className="invalid-feedback">{errors.equipmentDescription || "Please enter a description."}</div>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Brand</label>
                      <input
                        type="text"
                        name="itemBrand"
                        value={form.itemBrand}
                        onChange={handleChange}
                        className={`form-control ${wasValidated && errors.itemBrand ? "is-invalid" : ""}`}
                        required
                      />
                      <div className="invalid-feedback">{errors.itemBrand || "Please enter a brand."}</div>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Quantity</label>
                      <input
                        type="number"
                        name="equipmentQty"
                        value={form.equipmentQty}
                        onChange={handleChange}
                        className={`form-control ${wasValidated && errors.equipmentQty ? "is-invalid" : ""}`}
                        required
                        min="1"
                      />
                      <div className="invalid-feedback">{errors.equipmentQty || "Please enter a valid quantity."}</div>
                    </div>
                  </div>
                  {/* Right: More fields & image upload */}
                  <div className="col-md-6 d-flex flex-column align-items-center justify-content-center">
                    <div className="mb-3 w-100 text-center">
                      <label className="form-label">Rate Per Day</label>
                      <input
                        type="number"
                        name="equipmentRatePerDay"
                        value={form.equipmentRatePerDay}
                        onChange={handleChange}
                        className={`form-control ${wasValidated && errors.equipmentRatePerDay ? "is-invalid" : ""}`}
                        required
                        min="0"
                      />
                      <div className="invalid-feedback">{errors.equipmentRatePerDay || "Please enter a valid rate."}</div>
                    </div>
                    <div className="mb-3 w-100 text-center">
                      <label className="form-label">Deposit Amount</label>
                      <input
                        type="number"
                        name="equipmentDepositAmount"
                        value={form.equipmentDepositAmount}
                        onChange={handleChange}
                        className={`form-control ${wasValidated && errors.equipmentDepositAmount ? "is-invalid" : ""}`}
                        required
                        min="0"
                      />
                      <div className="invalid-feedback">{errors.equipmentDepositAmount || "Please enter a valid deposit amount."}</div>
                    </div>
                    <div className="mb-3 w-100 text-center">
                      <label className="form-label">Availability Status</label>
                      <select
                        name="equipmentAvailability"
                        value={form.equipmentAvailability}
                        onChange={handleChange}
                        className="form-select"
                        required
                      >
                        <option value="AVAILABLE">Available</option>
                        <option value="NOT_AVAILABLE">Not Available</option>
                      </select>
                    </div>
                    <div className="mb-3 w-100 text-center">
                      <label className="form-label">Category</label>
                      <select
                        name="catogery" // <-- Use 'catogery' here
                        value={form.catogery}
                        onChange={handleChange}
                        className={`form-select ${wasValidated && errors.catogery ? "is-invalid" : ""}`}
                        required
                      >
                        <option value="">Select Category</option>
                        <option value="Heavy Machinery">Heavy Machinery</option>
                        <option value="Concrete & Earthwork Equipment">Concrete & Earthwork Equipment</option>
                        <option value="Lifting & Access Equipment">Lifting & Access Equipment</option>
                        <option value="Power & Utility Equipment">Power & Utility Equipment</option>
                        <option value="Other">Other</option>
                      </select>
                      <div className="invalid-feedback">{errors.catogery || "Please select a category."}</div>
                    </div>
                    <div className="mb-3 w-100 text-center">
                      <label className="form-label">Equipment Images</label>
                      <div className="mb-3 d-flex flex-wrap justify-content-center" style={{ gap: "10px" }}>
                        {imagePreviews.length > 0 ? (
                          imagePreviews.map((src, idx) => (
                            <img
                              key={idx}
                              src={src}
                              alt={`Preview ${idx + 1}`}
                              className="rounded shadow"
                              style={{
                                width: "110px",
                                height: "110px",
                                objectFit: "cover",
                                border: "1px solid #ddd"
                              }}
                            />
                          ))
                        ) : (
                          <img
                            src="https://mdbootstrap.com/img/Photos/Others/placeholder.jpg"
                            alt="Preview"
                            className="rounded shadow"
                            style={{
                              width: "110px",
                              height: "110px",
                              objectFit: "cover",
                              border: "1px solid #ddd"
                            }}
                          />
                        )}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className={`form-control ${wasValidated && errors.equipmentImages ? "is-invalid" : ""}`}
                        onChange={handleImageChange}
                        required
                        multiple
                      />
                      <div className="invalid-feedback">{errors.equipmentImages || "Please select at least one image."}</div>
                    </div>
                  </div>
                </div>
                <button type="submit" className="btn btn-success w-100 mt-3">
                  Save
                </button>
                {success && <div className="alert alert-info mt-3">{success}</div>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddEquipment;
