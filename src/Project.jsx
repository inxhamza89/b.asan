import React, { useState } from "react";
import './Project.css';

const Project = () => {
  const [formData, setFormData] = useState({
    name: "",
    cnic: "",
    gender: "Male",
    serviceCategory: "Electrician",
    province: "Punjab",
    district: "Sargodha Tehsil",
    charges: "",
    otp: "",
  });
  const vendors = [
    {
      name: "Jainat",
      verified: true,
      rate: "Rs. 500 / hour",
      category: "Electricians",
      reviews: "14v",
    },
    {
      name: "Tutor Jutan",
      verified: false,
      rate: "Rs 45 / hour",
      category: "Tutors",
      rating: 4,
    },
    {
      name: "Carpenters",
      verified: false,
      rate: "Rs. 11 Arifaer",
      category: "Carpenters",
    },
    {
      name: "Caterers",
      verified: false,
      rate: "Rs. 5 / hour",
      category: "Caterers",
    },
  ];
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "radio" ? value : value,
    });
  };
  const handleRegister = (e) => {
    e.preventDefault();
    alert("Vendor registered!");
  };

  return (
    <div className="project-root">
      <header className="header-bar">
        <div className="logo-block">
          <span className="logo-main">B.ASAN</span>
          <span className="logo-sub">PAKISTAN</span>
        </div>
        <nav className="header-nav">
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Register as Vendor</a>
          <a href="#">Find a Service</a>
          <a href="#">Admin Log</a>
        </nav>
      </header>

      <section className="hero-section">
        <div className="hero-center">
          <div className="urdu-heading">
            فتتگ ترثب ذونیں — جی ترثب کریے
          </div>
          <div className="main-heading">
            Find Trusted Vendors Near You — By Area, Service & Charges
          </div>
        </div>
        <div className="search-bar">
          <select defaultValue="Province">
            <option>Province</option>
            <option>Punjab</option>
            <option>Sindh</option>
          </select>
          <select defaultValue="District">
            <option>District</option>
            <option>Sargodha</option>
            <option>Lahore</option>
          </select>
          <select defaultValue="Tehsil">
            <option>Tehsil</option>
            <option>Sargodha Tehsil</option>
            <option>Model Town</option>
          </select>
          <select defaultValue="Service Category">
            <option>Service Category</option>
            <option>Electrician</option>
            <option>Carpenter</option>
            <option>Caterer</option>
            <option>Tutor</option>
            <option>plumber</option>
            <option>home cleaner</option>
          </select>
          <button className="search-btn">Search</button>
        </div>
      </section>

      <section className="registration-form">
        <h3>Sample Vendor Registration Form</h3>
        <form onSubmit={handleRegister}>
          <div className="form-grid">
            <div>
              <label className="form-label" htmlFor="name">Name</label>
              <input id="name" type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
            </div>
            <div>
              <label className="form-label" htmlFor="cnic">CNIC Number</label>
              <input id="cnic" type="text" name="cnic" placeholder="CNIC Number" value={formData.cnic} onChange={handleChange} />
            </div>

            <div>
              <label className="form-label">Gender</label>
              <div className="gender-radio">
                <label>
                  <input type="radio" name="gender" value="Male" checked={formData.gender === "Male"} onChange={handleChange} />
                  Male
                </label>
                <label>
                  <input type="radio" name="gender" value="Female" checked={formData.gender === "Female"} onChange={handleChange} />
                  Female
                </label>
              </div>
            </div>

            <div>
              <label className="form-label" htmlFor="serviceCategory">Service Category</label>
              <select id="serviceCategory" name="serviceCategory" value={formData.serviceCategory} onChange={handleChange}>
                <option>Electrician</option>
                <option>Carpenter</option>
                <option>Caterer</option>
                <option>Tutor</option>
              </select>
            </div>

            <div>
              <label className="form-label" htmlFor="province">Province</label>
              <select id="province" name="province" value={formData.province} onChange={handleChange}>
                <option>Punjab</option>
                <option>Sindh</option>
              </select>
            </div>

            <div>
              <label className="form-label" htmlFor="district">District</label>
              <select id="district" name="district" value={formData.district} onChange={handleChange}>
                <option>Sargodha Tehsil</option>
                <option>Model Town</option>
              </select>
            </div>

            <div>
              <label className="form-label" htmlFor="charges">Charges per Service</label>
              <input id="charges" type="text" name="charges" placeholder="Charges per Service" value={formData.charges} onChange={handleChange} />
            </div>
            <div>
              <label className="form-label" htmlFor="otp">OTP Verification</label>
              <input id="otp" type="text" name="otp" placeholder="OTP Verification" value={formData.otp} onChange={handleChange} />
            </div>
          </div>

          <div className="form-actions">
            <button type="button">Upload Picture</button>
            <button type="button">Upload Certificate (optional)</button>
            <button type="submit">Register</button>
          </div>
        </form>
      </section>

      <section className="area-section">
        <h3>Area-Wise Category Display</h3>
        <div className="area-bar">
          <select><option>Punjab</option></select>
          <select><option>Lahore</option></select>
          <select><option>Model Town</option></select>
        </div>

        <div className="vendor-grid">
          {vendors.map((v, i) => (
            <div key={i} className="vendor-card">
              <div className="vendor-header">
                <span className="vendor-name">
                  {v.name} {v.verified && <span className="verified">Verified</span>}
                </span>
              </div>
              <span className="vendor-rate">{v.rate}</span>
              {v.rating && (
                <div className="vendor-stars">
                  {"★".repeat(v.rating)}{"☆".repeat(5 - v.rating)}
                </div>
              )}
              <div className="vendor-bottom-row">
                <span className="vendor-category">
                  {v.category} {v.reviews && <span className="vendor-reviews">• {v.reviews}</span>}
                </span>
                <button className="contact-btn">Contact now</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Project;