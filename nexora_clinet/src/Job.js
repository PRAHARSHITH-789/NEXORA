import React from "react";
import { useLocation } from "react-router-dom";
function JobDetailsPage() {
  const job = {
    company: "Medha Servo",
    aboutCompany:
      "Medha Servo is a leading tech company specializing in software development and automation solutions. It has a strong focus on innovation, employee growth, and delivering high-quality products.",
    role: "Software Development Engineer Intern",
    location: "Hyderabad",
    responsibilities: [
      "Develop and maintain web applications",
      "Collaborate with cross-functional teams",
      "Write clean and efficient code",
      "Participate in code reviews",
    ],
    internshipDuration: "3 months",
    packageScale: "₹25,000 - ₹30,000 / month",
    website: "https://medhaservo.com",
    logo: "tnpc_logo.jpeg",
  };
  const location =useLocation();
  const {jobId}=location.state;


  const handleApply = () => {
    alert(`Applied for ${job.role} at ${job.company}`);
  };

  return (
    <div className="container my-5">
      <div className="card shadow-sm p-4 rounded-4">

        {/* Header: Logo + Role + Apply Button */}
        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between mb-4 gap-3">
          <div className="d-flex align-items-center gap-3 flex-grow-1">
            <img
              src={job.logo}
              alt={job.company}
              className="rounded-circle"
              style={{ width: "80px", height: "80px", objectFit: "cover" }}
            />
            <div>
              <h3 className="fw-bold mb-1">{job.role}</h3>
              <p className="text-muted mb-0">{job.company}</p>
              <li>{jobId}</li>
            </div>
          </div>
          <button className="btn btn-success align-self-start" onClick={handleApply}>
            Apply
          </button>
        </div>

        {/* Job Details as Read-Only Input Boxes */}
        <div className="row g-3">
          <div className="col-12 col-md-6">
            <label className="form-label fw-bold">Location</label>
            <input type="text" className="form-control" value={job.location} readOnly />
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label fw-bold">Internship Duration</label>
            <input type="text" className="form-control" value={job.internshipDuration} readOnly />
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label fw-bold">Package / Salary</label>
            <input type="text" className="form-control" value={job.packageScale} readOnly />
          </div>

          <div className="col-12 col-md-6">
            <label className="form-label fw-bold">Company Website</label>
            <input type="text" className="form-control" value={job.website} readOnly />
          </div>

          <div className="col-12">
            <label className="form-label fw-bold">About Company</label>
            <textarea className="form-control" rows="3" value={job.aboutCompany} readOnly />
          </div>

          <div className="col-12">
            <label className="form-label fw-bold">Responsibilities</label>
            <textarea
              className="form-control"
              rows="5"
              value={job.responsibilities.join("\n")}
              readOnly
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobDetailsPage;
