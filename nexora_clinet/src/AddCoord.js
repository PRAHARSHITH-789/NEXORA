import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import Navbar from "./Navbar";

function AddCoordinator() {
  const [formData, setFormData] = useState({
      name: "",
        branch: "",
        id: "",
        email: "",
        resume: "",
        photo: "",
        phone: "",
        year: "",
        Domain: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 🔹 Send data to backend (adjust URL as needed)
      const res = await axios.post("http://localhost:5000/coordinators/coordinator-create", formData);
      alert("Coordinator added successfully!");
      console.log(res.data);
      setFormData({
       
        name: "",
        branch: "",
        id: "",
        email: "",
        resume: "",
        photo: "",
        phone: "",
        year: "",
        Domain: "",
      });
    } catch (err) {
      console.error(err);
      alert("Error adding coordinator");
    }
  };

  return (<>
  <Navbar/>
    <div className="container mt-5 p-4 shadow-lg rounded-3 bg-light" style={{ maxWidth: "700px" }}>
      <h3 className="text-center mb-4">Add New Coordinator</h3>
      <form onSubmit={handleSubmit}>
        {/* Present */}
        

        {/* Name */}
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Branch */}
        <div className="mb-3">
          <label className="form-label">Branch</label>
          <select
            className="form-select"
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            required
          >
            <option value="">Select Branch</option>
            <option value="ECE">ECE</option>
            <option value="CSE">CSE</option>
            <option value="EEE">EEE</option>
            <option value="MECH">MECH</option>
            <option value="CIVIL">CIVIL</option>
          </select>
        </div>

        {/* ID Number */}
        <div className="mb-3">
          <label className="form-label">ID Number</label>
          <input
            type="text"
            className="form-control"
            name="id"
            placeholder="Enter ID number"
            value={formData.id}
            onChange={handleChange}
            required
          />
        </div>

        {/* College Mail */}
        <div className="mb-3">
          <label className="form-label">College Mail</label>
          <input
            type="email"
            className="form-control"
            name="email"
            placeholder="example@rgukt.ac.in"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Resume Drive Link */}
        <div className="mb-3">
          <label className="form-label">Resume Drive Link</label>
          <input
            type="url"
            className="form-control"
            name="resume"
            placeholder="Enter Google Drive link"
            value={formData.resume}
            onChange={handleChange}
            required
          />
        </div>

        {/* Photo */}
        <div className="mb-3">
          <label className="form-label">Photo URL</label>
          <input
            type="url"
            className="form-control"
            name="photo"
            placeholder="Enter photo link"
            value={formData.photo}
            onChange={handleChange}
            required
          />
        </div>

        {/* Phone Number */}
        <div className="mb-3">
          <label className="form-label">Phone Number</label>
          <input
            type="tel"
            className="form-control"
            name="phone"
            placeholder="Enter phone number"
            pattern="[0-9]{10}"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        {/* Year */}
        <div className="mb-3">
          <label className="form-label">Year</label>
          <select
            className="form-select"
            name="year"
            value={formData.year}
            onChange={handleChange}
            required
          >
            <option value="">Select Year</option>
            <option value="E1">E1</option>
            <option value="E2">E2</option>
            <option value="E3">E3</option>
            <option value="E4">E4</option>
          </select>
        </div>

        {/* Interested Domain */}
        <div className="mb-3">
          <label className="form-label">Interested Domain</label>
          <input
            type="text"
            className="form-control"
            name="Domain"
            placeholder="e.g., Web Development, AI, IoT"
            value={formData.Domain}
            onChange={handleChange}
            required
          />
        </div>

        {/* Submit */}
        <div className="text-center">
          <button type="submit" className="btn btn-primary px-5">
            Submit
          </button>
        </div>
      </form>
    </div>
    </>
  );
}

export default AddCoordinator;
