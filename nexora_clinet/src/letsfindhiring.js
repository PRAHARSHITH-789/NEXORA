import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function LetsFindHiring() {
  const [formData, setFormData] = useState({
    companyName: "",
    hrName: "",
    phone: "",
    email: "",
    location: "",
    website: "",
    status:{
      mailed:true,
    }
  });

  const [status, setStatus] = useState({ loading: false, message: "" });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, message: "" });

    try {
      const response = await axios.post(
        "http://localhost:5000/companies/company-create",
        formData
      );

      console.log("✅ Submitted data:", response.data);

      setStatus({
        loading: false,
        message: "Company details submitted successfully 🚀",
      });

      // clear form after submit
      setFormData({
        companyName: "",
        hrName: "",
        phone: "",
        email: "",
        location: "",
        website: "",
      });
    } catch (err) {
      console.error("❌ Error submitting form:", err);
      setStatus({
        loading: false,
        message: "Error submitting company details. Please try again.",
      });
    }
  };

  return (
    <div className="container my-4 shadow-sm rounded-4 p-4 bg-white">
      <h3 className="fw-bold text-center mb-4 text-primary">
        Let’s Find Hiring 🚀
      </h3>
      <p className="text-muted text-center mb-4">
        Enter details of a company you know is hiring — help your peers connect!
      </p>

      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              className="form-control rounded-3"
              placeholder="e.g. Infosys Ltd."
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">HR Name</label>
            <input
              type="text"
              name="hrName"
              value={formData.hrName}
              onChange={handleChange}
              className="form-control rounded-3"
              placeholder="e.g. Ravi Kumar"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="form-control rounded-3"
              placeholder="e.g. +91 9876543210"
              pattern="[0-9+ ]{8,15}"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Email ID</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control rounded-3"
              placeholder="e.g. hr@company.com"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Company Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="form-control rounded-3"
              placeholder="e.g. Hyderabad, India"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Website Link</label>
            <input
              type="url"
              name="website"
              value={formData.website}
              onChange={handleChange}
              className="form-control rounded-3"
              placeholder="https://company.com"
            />
          </div>
        </div>

        <div className="text-center mt-4">
          <button
            type="submit"
            disabled={status.loading}
            className="btn btn-primary px-5 py-2 rounded-pill shadow-sm"
          >
            {status.loading ? "Submitting..." : "Submit Details"}
          </button>
        </div>
      </form>

      {status.message && (
        <div className="alert alert-info text-center mt-4" role="alert">
          {status.message}
        </div>
      )}
    </div>
  );
}
