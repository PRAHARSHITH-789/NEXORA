import React from "react";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
const jobsAvailable = [
  { id: 1, title: "Library Assistant", company: "Campus Library", location: "Main Campus", deadline: "2025-10-15", logo: "moschip.jpeg" },
  { id: 2, title: "Lab Technician", company: "Physics Lab", location: "Science Block", deadline: "2025-10-18", logo: "radiogeet.webp" },
  { id: 3, title: "Software Developer", company: "Medha Servo", location: "Hyderabad", deadline: "2025-10-17", logo: "ceremorphic.jpeg" },
  { id: 4, title: "Marketing Intern", company: "Campus Media", location: "Main Campus", deadline: "2025-10-20", logo: "tnpc_logo.jpeg" },
  { id: 5, title: "Lab Assistant", company: "Chemistry Lab", location: "Science Block", deadline: "2025-10-19", logo: "tnpc_logo.jpeg" },
  ];
  
function RegistrationPage() {
    const navigate=useNavigate();

  const handleView = (job_id) => {
navigate("/JobProfile", { state: { jobId: job_id } });
  };

  return (
    <div className="container  ">
        <Navbar registration={true}/>
<div className="row w-100"> 
      {jobsAvailable.map((job) => (
        <div key={job.id} className="card mb-3  col-md-4 shadow-sm mx-4 rounded-4" style={{width:"500px",height:"20vh"}}>
          <div className="row g-0 align-items-center p-3">
            {/* Company Logo */}
            <div className="col-auto">
              <img
                src={job.logo}
                alt={job.company}
                className="img-fluid rounded-circle"
                style={{ width: "60px", height: "60px", objectFit: "cover" }}
              />
            </div>

            {/* Job Info */}
            <div className="col ms-3">
              <h5 className="mb-1 fw-bold">{job.title}</h5>
              <p className="mb-1 text-muted">{job.company} | {job.location}</p>
              <small className="text-danger">Registration ends: {job.deadline}</small>
            </div>

            {/* View Button */}
            <div className="col-auto">
              <button className="btn btn-primary" onClick={() => handleView(job.id)}>
                View
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
     </div>
  );
 
}

export default RegistrationPage;
