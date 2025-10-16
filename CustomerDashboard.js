import React, { useState, useEffect, useRef } from 'react';
import Header1 from './Header1';
import axios from 'axios';
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function CustomerDashboard({ user, isUserMenuOpen, setUserMenuOpen, toggleUserMenu, userMenuRef }) {
  const contactUsRef = useRef(null);
  const navigate = useNavigate(); // Add this at the top of your component

  const [search, setSearch] = useState('');
  const [view, setView] = useState('items');
  const [items, setItems] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [hovered, setHovered] = useState(null); // <-- Added hovered state

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    whatsappNumber: '',
    message: ''
  });
  const [contactSuccess, setContactSuccess] = useState('');
  const [contactError, setContactError] = useState('');

  useEffect(() => {
    fetchItems();
    fetchEquipment();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get('http://localhost:8086/api/v1/item/get-all');
      setItems(res.data.data || []);
    } catch (err) {
      setItems([]);
    }
  };

  const fetchEquipment = async () => {
    try {
      const res = await axios.get('http://localhost:8086/api/v1/equipments/all');
      setEquipment(res.data.data || []);
    } catch (err) {
      setEquipment([]);
    }
  };

  const data = view === 'items' ? items : equipment;

  // Utility to chunk array into rows of 5
  const chunkArray = (arr, size) => {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  };

  // Add to cart handler (placeholder)
  const handleAddToCart = () => {
    alert(`Added ${quantity} ${view === 'items' ? selected.itemName : selected.equipmentName} to cart!`);
    setSelected(null);
    setQuantity(1);
  };

  // Contact form handlers
  const handleContactChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  // Handle contact form submit
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactSuccess('');
    setContactError('');
    try {
      const dto = {
        name: contactForm.name,
        email: contactForm.email,
        whatsappNumber: contactForm.whatsappNumber,
        message: contactForm.message
      };
      await axios.post('http://localhost:8086/api/support/save', dto);
      setContactSuccess('Your message has been sent successfully!');
      setContactForm({ name: '', email: '', whatsappNumber: '', message: '' });
    } catch (error) {
      setContactError('Failed to send message. Please try again.');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f7f9fa' }}>
      <Header1
        user={user}
        isUserMenuOpen={isUserMenuOpen}
        setUserMenuOpen={setUserMenuOpen}
        toggleUserMenu={toggleUserMenu}
        userMenuRef={userMenuRef}
      />
      <div style={{ maxWidth: '1400px', margin: '0 auto', paddingTop: '90px', paddingLeft: '40px', paddingRight: '40px' }}>
        {/* Welcome and search section */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
          {/* Left column: Paragraph */}
          <div style={{ flex: 1, paddingRight: '30px' }}>
            <h2>Welcome to Customer Dashboard</h2>
            <p>
              This system helps customers easily find, compare, and order construction items and equipment.
              You can search for products, switch between items and equipment, and view details in a simple card layout.
              Enjoy a seamless experience for all your construction needs!
            </p>
          </div>
          {/* Right column: Image */}
          <div style={{ flex: 1, textAlign: 'center' }}>
            <img
              src="https://www.pngyp.com/img/cats/construction.jpg"
              alt="Customer"
              style={{ maxWidth: '320px', borderRadius: '12px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}
            />
          </div>
        </div>
        {/* Search bar and buttons */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
          <input
            type="text"
            placeholder={`Search ${view === 'items' ? 'Items' : 'Equipment'}...`}
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '40%',
              padding: '14px',
              borderRadius: '8px',
              border: '1.5px solid #ccc',
              fontSize: '18px',
              marginRight: '1.5cm' // <-- Set distance to 3cm
            }}
          />
          <FaShoppingCart
            style={{
              fontSize: "2rem",
              color: "#e41717",
              cursor: "pointer",
              marginRight: "0px"
            }}
            title="Go to Cart"
            onClick={() => navigate("/addtocart")}
          />
          <div style={{ display: 'flex', gap: '12px', marginLeft: 'auto' }}>
            <button
              style={{
                padding: '12px 32px',
                borderRadius: '8px',
                border: 'none',
                background: view === 'items' ? '#007bff' : '#eee',
                color: view === 'items' ? '#fff' : '#333',
                fontWeight: 'bold',
                fontSize: '16px',
                cursor: 'pointer',
                minWidth: '120px'
              }}
              onClick={() => setView('items')}
            >
              Items
            </button>
            <button
              style={{
                padding: '12px 32px',
                borderRadius: '8px',
                border: 'none',
                background: view === 'equipment' ? '#007bff' : '#eee',
                color: view === 'equipment' ? '#fff' : '#333',
                fontWeight: 'bold',
                fontSize: '16px',
                cursor: 'pointer',
                minWidth: '120px'
              }}
              onClick={() => setView('equipment')}
            >
              Equipment
            </button>
          </div>
        </div>
        {/* Cards section */}
        {chunkArray(
          data.filter(d => (d.itemName || d.equipmentName || d.name || '').toLowerCase().includes(search.toLowerCase())),
          5
        ).map((row, rowIdx) => (
          <div key={rowIdx} style={{ display: 'flex', gap: '32px', justifyContent: 'center', flexWrap: 'nowrap', marginBottom: '40px' }}>
            {row.map(d => (
              <div
                key={d.itemId || d.equipmentId || d.id}
                style={{
                  background: '#fff',
                  borderRadius: '16px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
                  padding: '32px 18px',
                  width: '220px',
                  height: '320px',
                  textAlign: 'center',
                  transition: 'box-shadow 0.2s',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}
                onMouseEnter={() => setHovered(d)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => {
                  // Navigate to details page
                  if (view === 'items') {
                    window.location.href = `/item/${d.itemId}`;
                  } else {
                    window.location.href = `/equipment/${d.equipmentId}`;
                  }
                }}
              >
                <img
                  src={d.imageUrl ? d.imageUrl : 'https://mdbootstrap.com/img/Photos/Others/placeholder.jpg'}
                  alt={d.itemName || d.equipmentName || d.name}
                  style={{ width: "96px", height: "96px", objectFit: "cover", borderRadius: "8px" }}
                />
                <h5 style={{ fontWeight: 'bold', marginBottom: '16px', fontSize: '20px' }}>
                  {d.itemName || d.equipmentName || d.name}
                </h5>
                <div style={{ marginBottom: '8px', fontSize: '15px', color: '#555' }}>
                  {d.itemBrand || d.brand || ''}
                </div>
                {/* Popup on hover */}
                {hovered === d && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: '50%',
                    transform: 'translate(-50%, 10px)',
                    background: '#fff',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
                    borderRadius: '12px',
                    padding: '18px',
                    zIndex: 10,
                    minWidth: '220px',
                    fontSize: '15px'
                  }}>
                    {view === 'items' ? (
                      <>
                        <div><b>Description:</b> {d.itemDescription || 'N/A'}</div>
                        <div><b>Brand:</b> {d.itemBrand || 'N/A'}</div>
                        <div><b>Qty:</b> {d.itemQty || 'N/A'}</div>
                        <div><b>Price:</b> {d.sellingPrice ? `Rs. ${d.sellingPrice}` : 'N/A'}</div>
                        <div><b>Availability:</b> {d.availabilityStatus || 'N/A'}</div>
                      </>
                    ) : (
                      <>
                        <div><b>Description:</b> {d.equipmentDescription || 'N/A'}</div>
                        <div><b>Brand:</b> {d.itemBrand || 'N/A'}</div>
                        <div><b>Qty:</b> {d.equipmentQty || 'N/A'}</div>
                        <div><b>Rate/Day:</b> {d.equipmentRatePerDay ? `Rs. ${d.equipmentRatePerDay}` : 'N/A'}</div>
                        <div><b>Deposit:</b> {d.equipmentDepositAmount ? `Rs. ${d.equipmentDepositAmount}` : 'N/A'}</div>
                        <div><b>Availability:</b> {d.equipmentAvailability || 'N/A'}</div>
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
        {/* Details Modal */}
        {selected && (
          <div
            style={{
              position: 'fixed',
              top: 0, left: 0, width: '100vw', height: '100vh',
              background: 'rgba(0,0,0,0.45)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onClick={() => setSelected(null)}
          >
            <div
              style={{
                background: '#fff',
                borderRadius: '32px',
                boxShadow: '0 16px 64px rgba(0,0,0,0.28)',
                width: '1200px',
                maxWidth: '99vw',
                minHeight: '700px',
                display: 'flex',
                padding: '64px',
                gap: '64px',
                position: 'relative'
              }}
              onClick={e => e.stopPropagation()}
            >
              {/* Left: Image */}
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src={selected.imageUrl ? selected.imageUrl : 'https://mdbootstrap.com/img/Photos/Others/placeholder.jpg'}
                  alt={selected.itemName || selected.equipmentName || selected.name}
                  style={{
                    width: '500px',
                    height: '500px',
                    objectFit: 'cover',
                    borderRadius: '24px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.13)'
                  }}
                />
              </div>
              {/* Right: Details */}
              <div style={{ flex: 2, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h2 style={{ fontWeight: 'bold', marginBottom: '32px', fontSize: '2.5rem', color: '#007bff' }}>
                  {selected.itemName || selected.equipmentName || selected.name}
                </h2>
                <table style={{ width: '100%', fontSize: '1.35rem', marginBottom: '32px' }}>
                  <tbody>
                    {view === 'items' ? (
                      <>
                        <tr>
                          <td style={{ fontWeight: 'bold', padding: '12px 18px', width: '220px' }}>Description</td>
                          <td style={{ padding: '12px 18px' }}>{selected.itemDescription || 'N/A'}</td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 'bold', padding: '12px 18px' }}>Brand</td>
                          <td style={{ padding: '12px 18px' }}>{selected.itemBrand || 'N/A'}</td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 'bold', padding: '12px 18px' }}>Available Quantity</td>
                          <td style={{ padding: '12px 18px' }}>{selected.itemQty || 'N/A'}</td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 'bold', padding: '12px 18px' }}>Selling Price</td>
                          <td style={{ padding: '12px 18px', color: '#007bff', fontWeight: 'bold' }}>
                            {selected.sellingPrice ? `Rs. ${selected.sellingPrice}` : 'N/A'}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 'bold', padding: '12px 18px' }}>Availability</td>
                          <td style={{ padding: '12px 18px' }}>{selected.availabilityStatus || 'N/A'}</td>
                        </tr>
                      </>
                    ) : (
                      <>
                        <tr>
                          <td style={{ fontWeight: 'bold', padding: '12px 18px', width: '220px' }}>Description</td>
                          <td style={{ padding: '12px 18px' }}>{selected.equipmentDescription || 'N/A'}</td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 'bold', padding: '12px 18px' }}>Brand</td>
                          <td style={{ padding: '12px 18px' }}>{selected.itemBrand || 'N/A'}</td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 'bold', padding: '12px 18px' }}>Available Quantity</td>
                          <td style={{ padding: '12px 18px' }}>{selected.equipmentQty || 'N/A'}</td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 'bold', padding: '12px 18px' }}>Rate Per Day</td>
                          <td style={{ padding: '12px 18px', color: '#007bff', fontWeight: 'bold' }}>
                            {selected.equipmentRatePerDay ? `Rs. ${selected.equipmentRatePerDay}` : 'N/A'}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 'bold', padding: '12px 18px' }}>Deposit Amount</td>
                          <td style={{ padding: '12px 18px', color: '#007bff', fontWeight: 'bold' }}>
                            {selected.equipmentDepositAmount ? `Rs. ${selected.equipmentDepositAmount}` : 'N/A'}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: 'bold', padding: '12px 18px' }}>Availability</td>
                          <td style={{ padding: '12px 18px' }}>{selected.equipmentAvailability || 'N/A'}</td>
                        </tr>
                      </>
                    )}
                    <tr>
                      <td style={{ fontWeight: 'bold', padding: '12px 18px' }}>Select Quantity</td>
                      <td style={{ padding: '12px 18px' }}>
                        <input
                          id="quantity"
                          type="number"
                          min={1}
                          max={view === 'items' ? selected.itemQty : selected.equipmentQty}
                          value={quantity}
                          onChange={e => setQuantity(Math.max(1, Number(e.target.value)))}
                          style={{
                            width: '120px',
                            padding: '12px',
                            borderRadius: '10px',
                            border: '1.5px solid #ccc',
                            fontSize: '1.2rem'
                          }}
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div style={{ display: 'flex', gap: '16px', marginTop: '8px', alignItems: 'center' }}>
                  <button
                    onClick={handleAddToCart}
                    style={{
                      padding: '10px 24px',
                      borderRadius: '8px',
                      border: 'none',
                      background: '#28a745',
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: '1.1rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 2px 8px rgba(40,167,69,0.10)'
                    }}
                  >
                    <FaShoppingCart /> Add to Cart
                  </button>
                  <button
                    onClick={() => setSelected(null)}
                    style={{
                      padding: '10px 24px',
                      borderRadius: '8px',
                      border: 'none',
                      background: '#eee',
                      color: '#333',
                      fontWeight: 'bold',
                      fontSize: '1.1rem',
                      cursor: 'pointer'
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Contact Us Section */}
        <section className="contact-section">
          <div className="container-fluid" style={{ maxWidth: "900px", margin: "0 auto" }}>
            <div className="row align-items-center">
              {/* Left: Background Image */}
              <div
                className="col-md-6 contact-bg"
                style={{
                  minHeight: "400px",
                  backgroundImage: "url('https://image.slidesdocs.com/responsive-images/background/3d-render-of-construction-site-featuring-residential-building-crane-and-excavator-powerpoint-background_ecf30e9cd2__960_540.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderRadius: "12px 0 0 12px"
                }}
              ></div>
              {/* Right: Contact Form */}
              <div className="col-md-6 d-flex justify-content-center align-items-center py-5">
                <form className="contact-form shadow p-4 rounded bg-white" style={{ width: "100%", maxWidth: "400px" }} onSubmit={handleContactSubmit}>
                  <h3 className="mb-3 fw-bold text-center">Contact Us</h3>
                  <p className="mb-4 text-center text-muted">For more details, please fill out the form below.</p>
                  {contactSuccess && <div className="alert alert-success">{contactSuccess}</div>}
                  {contactError && <div className="alert alert-danger">{contactError}</div>}
                  <div className="mb-3">
                    <input type="text" className="form-control" placeholder="Name" name="name" value={contactForm.name} onChange={handleContactChange} required />
                  </div>
                  <div className="mb-3">
                    <input type="email" className="form-control" placeholder="Email" name="email" value={contactForm.email} onChange={handleContactChange} required />
                  </div>
                  <div className="mb-3">
                    <input type="text" className="form-control" placeholder="WhatsApp Number" name="whatsappNumber" value={contactForm.whatsappNumber} onChange={handleContactChange} required />
                  </div>
                  <div className="mb-3">
                    <textarea className="form-control" rows="4" placeholder="Message" name="message" value={contactForm.message} onChange={handleContactChange} required></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary w-100">Submit</button>
                </form>
              </div>
            </div>
          </div>
        </section>
        {/* Contact Us Footer */}
        <footer ref={contactUsRef} style={{ background: "#111", color: "white", padding: "40px 0", width: "100vw", marginLeft: "calc(-50vw + 50%)" }}>
          <div className="container">
            <div className="row align-items-center">
              {/* Contact Info */}
              <div className="col-md-8 mb-3 mb-md-0">
                <h4 style={{ color: "#FFD700" }}>Contact Us</h4>
                <p><span style={{ color: "#FFD700" }}>📍</span>123, Galle Road, Colombo, Sri Lanka</p>
                <p><span style={{ color: "#FFD700" }}>📞</span>+94 11 2345678</p>
                <p><span style={{ color: "#FFD700" }}>✉️</span>info@constructease.lk</p>
              </div>
              {/* Social / Brand */}
              <div className="col-md-4 text-md-end text-center">
                <h5 style={{ color: "#FFD700" }}>Construct.Ease</h5>
                <p className="mb-0" style={{ color: "#fff" }}>© {new Date().getFullYear()} All Rights Reserved.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default CustomerDashboard;