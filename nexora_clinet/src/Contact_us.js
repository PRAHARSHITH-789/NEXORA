import React, { useState } from "react";
import Navbar from "./Navbar";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    subject: "",
    reason: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been submitted.`);
    // you can send this formData to backend here
  };

  return (
    <div className="container ">
      <div className="card shadow-lg p-4 rounded-4 mx-auto mt-5 mb-5" style={{ maxWidth: "600px" }}>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="fs-5 fw-bold text-primary text-center"> Contact  Us.....</div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Mobile Number */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              className="form-control"
              placeholder="Enter your mobile number"
              pattern="[0-9]{10}"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </div>

          {/* Subject */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Subject</label>
            <input
              type="text"
              name="subject"
              className="form-control"
              placeholder="Subject of your contact"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          {/* Reason */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Reason to Contact</label>
            <textarea
              name="reason"
              className="form-control"
              rows="4"
              placeholder="Enter your reason to contact"
              value={formData.reason}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button type="submit" className="btn btn-primary px-4 rounded-3">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
