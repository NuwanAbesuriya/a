import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaHeart, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import Header1 from './Header1';
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"></link>

function HomePage({ user, onLogout }) {
  // Ref for cards section
  const cardsSectionRef = useRef(null);

  // Handler to switch view and scroll to cards
  const handleNavView = (viewType) => {
    setView(viewType);
    setTimeout(() => {
      cardsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    message: ''
  });
  const [contactSuccess, setContactSuccess] = useState('');
  const [contactError, setContactError] = useState('');
  const [items, setItems] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0); // pagination page
  const [view, setView] = useState('items');
  const navigate = useNavigate();
  const userMenuRef = useRef(null);
  const aboutUsRef = useRef(null);
  const contactUsRef = useRef(null);

  // Hero images
  const images = [
    "https://static.vecteezy.com/system/resources/previews/022/453/397/non_2x/silhouette-of-engineer-looking-at-construction-site-engineering-concept-double-exposure-generative-ai-free-photo.jpg",
    "https://th.bing.com/th/id/OIP.oTO8-Yp5IOIC8xVdFCWNZAHaE8?w=1000&h=667&rs=1&pid=ImgDetMain",
    "https://burst.shopifycdn.com/photos/construction-in-progress.jpg?width=1000&format=pjpg&exif=0&iptc=0"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(idx => (idx + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    }
    if (isUserMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isUserMenuOpen]);

  useEffect(() => {
    // Load items by default
    axios.get('http://localhost:8086/api/v1/item/get-all')
      .then(res => setItems(res.data.data || []))
      .catch(() => setItems([]));
    // Load equipment by default
    axios.get('http://localhost:8086/api/v1/equipment/get-all')
      .then(res => setEquipment(res.data.data || []))
      .catch(() => setEquipment([]));
  }, []);

  // Handle view change to load correct data
  useEffect(() => {
    if (view === 'items') {
      axios.get('http://localhost:8086/api/v1/item/get-all')
        .then(res => setItems(res.data.data || []))
        .catch(() => setItems([]));
    } else if (view === 'equipment') {
      axios.get('http://localhost:8086/api/v1/equipment/get-all')
        .then(res => setEquipment(res.data.data || []))
        .catch(() => setEquipment([]));
    }
    setPage(0); // Reset pagination on view change
  }, [view]);

  // Utility to chunk array into rows of 5
  const chunkArray = (arr, size) => {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  };

  // Filter and paginate
  // Filter and paginate for items or equipment
  const dataList = view === 'items' ? items : equipment;
  const filtered = dataList.filter(d =>
    ((view === 'items' ? d.itemName : d.equipmentName) || '').toLowerCase().includes(search.toLowerCase())
  );
  const cardsPerPage = 10; // 2 lines * 5 cards
  const startIdx = page * cardsPerPage;
  const paged = filtered.slice(startIdx, startIdx + cardsPerPage);
  const rows = chunkArray(paged, 5);

  const toggleUserMenu = () => setUserMenuOpen(open => !open);

  // Smooth scroll handlers
  const handleAboutUsClick = (e) => {
    e.preventDefault();
    aboutUsRef.current?.scrollIntoView({ behavior: "smooth" });
    setUserMenuOpen(false);
  };
  const handleContactUsClick = (e) => {
    e.preventDefault();
    contactUsRef.current?.scrollIntoView({ behavior: "smooth" });
    setUserMenuOpen(false);
  };

  // Handle contact form input change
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
      const res = await axios.post('http://localhost:8086/api/support/save', dto);
      setContactSuccess('Your message has been sent successfully!');
      setContactForm({ name: '', email: '', whatsappNumber: '', message: '' });
    } catch (error) {
      setContactError('Failed to send message. Please try again.');
    }
  };

  return (
    <div className="home-page bg-light" style={{ minHeight: "100vh", width: "100vw" }}>
      {/* Add Header1 here */}
      <Header1
        user={user}
        isUserMenuOpen={isUserMenuOpen}
        setUserMenuOpen={setUserMenuOpen}
        toggleUserMenu={toggleUserMenu}
        userMenuRef={userMenuRef}
        handleAboutUsClick={handleAboutUsClick}
        handleContactUsClick={handleContactUsClick}
        onLogout={onLogout}
      />
      {/* Add top padding so content is not hidden behind navbar */}
      <div style={{ paddingTop: "80px" }}>
        {/* ...rest of your page content (hero, about, footer, etc.)... */}
      </div>
      {/* Full-width Hero Section */}
      <div className="container-fluid p-0">
        <section className="d-flex align-items-center" style={{ background: "#ffb6c1", minHeight: "70vh", width: "100%" }}>
          <div className="container">
            <div className="row align-items-center">
              {/* Left: Hero Text */}
              <div className="col-md-6">
                <div className="text-white">
                  <h1 className="display-3 fw-bold mb-3">Construct.Ease</h1>
                  <div className="mb-3 fs-4">The Construction Resources Management System</div>
                  <button className="btn btn-dark px-3 btn-sm">Shop Now</button>
                </div>
              </div>
              {/* Right: Hero Image (auto-rotating) */}
              <div className="col-md-6 text-center">
                <img
                  src={images[currentImageIndex]}
                  alt="Construction"
                  className="img-fluid rounded"
                  style={{ maxHeight: "400px", objectFit: "cover", transition: "opacity 0.7s" }}
                  key={currentImageIndex}
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* About Us Section */}
      <section ref={aboutUsRef} style={{ background: "lavender", color: "black", padding: "60px 0" }}>
        <div className="container">
          <div className="row align-items-center">
            {/* Text */}
            <div className="col-md-7 mb-4 mb-md-0">
              <h2 className="mb-4 fw-bold">About Us</h2>
              <p style={{ textAlign: "justify" }}>
              Welcome to Construct.Ease — your trusted partner in building smarter, faster, and stronger.
At Construct.Ease, we believe that managing construction resources should be as precise and efficient as building itself. We are a next-generation, web-based platform designed to connect suppliers, constructors, and administrators under one unified system. Our mission is simple: to streamline construction resource management, enhance collaboration across stakeholders, and transform decision-making through intelligent digital solutions.
With Construct.Ease, suppliers can easily showcase and manage their inventory, while constructors can find, compare, and secure the best equipment and materials with the support of AI-powered search and recommendation tools. Our platform automates critical processes like inventory tracking, rental management, supplier verification, and order management — reducing manual errors, saving time, and empowering users to focus on what truly matters: completing successful construction projects.              </p>
              <p style={{ textAlign: "justify" }}>
              We understand that trust and transparency are the foundations of any strong industry. That’s why Construct.Ease prioritizes verified suppliers, real-time updates, order tracking, customer feedback, and seamless communication between all parties. Our AI-driven assistance ensures that constructors not only find the best resources but also manage their project inventories efficiently for maximum cost-effectiveness and project success.
Construct.Ease is more than just a platform — it’s a movement toward smarter construction management. Whether you're a supplier looking to grow your reach, a site manager sourcing critical equipment, or a project owner optimizing project timelines, Construct.Ease provides the tools, insights, and reliability you need to build the future with confidence.
Construct.Ease — Simplifying Construction, Amplifying Success.              </p>
            </div>
            {/* Image */}
            <div className="col-md-5 text-center">
              <img
                src="https://img.freepik.com/premium-photo/labor-profession-character_1057389-39494.jpg"
                alt="About Sri Lanka"
                className="img-fluid rounded shadow"
                style={{ maxHeight: "350px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ...existing About Us section... */}
<section style={{ background: "#fff", padding: "60px 0" }}>
  <div className="container">
    <h2 className="text-center mb-4 fw-bold">WHO WE ARE</h2>
    <hr className="mx-auto" style={{ width: "80px", borderTop: "3px solid #007bff" }} />
    <div className="row justify-content-center mt-5">
      <div className="col-md-4 mb-4">
        <div className="card h-100 text-center shadow-sm border-0">
          <div className="card-body">
            <div className="mb-3">
              <i className="fas fa-headset fa-3x text-primary"></i>
            </div>
            <h5 className="card-title fw-bold">BUDGET-FRIENDLY SOLUTIONS</h5>
            <p className="card-text">We understand that cost control is crucial in construction.
               Our platform helps you compare prices, manage resources wisely, and reduce waste, 
              ensuring that your projects remain high-quality yet cost-effective.</p>
          </div>
        </div>
      </div>
      <div className="col-md-4 mb-4">
        <div className="card h-100 text-center shadow-sm border-0">
          <div className="card-body">
            <div className="mb-3">
              <i className="fas fa-lightbulb fa-3x text-warning"></i>
            </div>
            <h5 className="card-title fw-bold">CREATIVE DESIGN</h5>
            <p className="card-text">Our platform ensures real-time communication between suppliers and constructors. 
              With instant updates, quick issue resolution, and order tracking, 
              we make sure your projects stay on schedule without unnecessary delays.</p>
          </div>
        </div>
      </div>
      <div className="col-md-4 mb-4">
        <div className="card h-100 text-center shadow-sm border-0">
          <div className="card-body">
            <div className="mb-3">
              <i className="fas fa-tags fa-3x text-success"></i>
            </div>
            <h5 className="card-title fw-bold">INNOVATIVE WORKFLOWS</h5>
            <p className="card-text">Say goodbye to paperwork and complex manual tracking. With our platform,
               users can enjoy smart digital tools such as location-based supplier search, real-time availability checks,
               and easy order management, making the whole process more organized and efficient.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>




      {/* Cards Section (before contact form) */}
  <div ref={cardsSectionRef} style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 0' }}>
        <h2 className="mb-4 fw-bold text-center">Featured Items</h2>
        {/* Search bar and toggle buttons */}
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
              marginRight: '20px'
            }}
          />
          <div style={{ display: 'flex', gap: '12px' }}>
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
        {rows.map((row, rowIdx) => (
          <div key={rowIdx} style={{ display: 'flex', gap: '32px', justifyContent: 'center', marginBottom: '32px' }}>
            {row.map(d => (
              <div
                key={view === 'items' ? d.itemId : d.equipmentId}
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
                  justifyContent: 'center'
                }}
              >
                <img
                  src={d.imageUrl ? d.imageUrl : 'https://mdbootstrap.com/img/Photos/Others/placeholder.jpg'}
                  alt={view === 'items' ? d.itemName : d.equipmentName}
                  style={{ width: "96px", height: "96px", objectFit: "cover", borderRadius: "8px" }}
                />
                <h5 style={{ fontWeight: 'bold', marginBottom: '16px', fontSize: '20px' }}>
                  {view === 'items' ? d.itemName : d.equipmentName}
                </h5>
                <div style={{ marginBottom: '8px', fontSize: '15px', color: '#555' }}>
                  {view === 'items' ? (d.itemBrand || '') : (d.equipmentBrand || '')}
                </div>
                {/* <button style={{
                  padding: '10px 28px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#007bff',
                  color: '#fff',
                  fontWeight: 'bold',
                  fontSize: '16px',
                  cursor: 'pointer',
                  marginTop: 'auto'
                }}>
                  View
                </button> */}
              </div>
            ))}
          </div>
        ))}
        {/* Pagination Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '24px' }}>
          <button
            className="btn btn-outline-primary"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>
          <button
            className="btn btn-outline-primary"
            disabled={startIdx + cardsPerPage >= filtered.length}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>

      <section className="contact-section">
  <div className="container-fluid">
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
      <footer ref={contactUsRef} style={{ background: "#111", color: "white", padding: "40px 0" }}>
        <div className="container">
          <div className="row align-items-center">
            {/* Contact Info */}
            <div className="col-md-8 mb-3 mb-md-0">
              <h4 style={{ color: "#FFD700" }}><FaEnvelope className="me-2" />Contact Us</h4>
              <p><FaMapMarkerAlt className="me-2" style={{ color: "#FFD700" }} />123, Galle Road, Colombo, Sri Lanka</p>
              <p><FaPhone className="me-2" style={{ color: "#FFD700" }} />+94 11 2345678</p>
              <p><FaEnvelope className="me-2" style={{ color: "#FFD700" }} />info@constructease.lk</p>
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
  );
}

export default HomePage;
