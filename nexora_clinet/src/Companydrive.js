import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const companyData = {
  logo: "https://via.placeholder.com/100",
  name: "TechCorp Solutions",
  location: "Hyderabad",
  studentsRegistered: 50,
  stages: {
    writtenTest: 50,
    groupDiscussion: 40,
    technicalInterview: 35,
    hr: 30,
    finalSelected: 25,
  },
};

const students = [
  { id: "CSE001", name: "Alice", branch: "CSE" },
  { id: "ECE002", name: "Bob", branch: "ECE" },
  { id: "ME003", name: "Charlie", branch: "ME" },
  { id: "CSE004", name: "David", branch: "CSE" },
];

const CompanyDrivePage = () => {
  return (
    <div className="container my-5">
      {/* Top Section */}
      <div className="row align-items-center p-4 shadow-sm rounded mb-4 bg-light">
        
        {/* Logo Column */}
        <div className="col-md-3 col-sm-12 text-center mb-3 mb-md-0">
          <img
            src="tnpc_logo.jpeg"
            alt="Company Logo"
            className="img-fluid rounded-circle border border-3 border-primary"
            style={{ width: "120px", height: "120px", objectFit: "cover" }}
          />
        </div>

        {/* Company Info Column */}
        <div className="col-md-5 col-sm-12">
          <h3 className="fw-bold text-primary mb-2">{companyData.name}</h3>
          <p className="mb-1 text-muted">
            <strong>Location:</strong> {companyData.location}
          </p>
          <p className="mb-0">
            <strong>Students Registered:</strong>{" "}
            <span className="text-success fw-semibold">
              {companyData.studentsRegistered}
            </span>
          </p>
          <hr />
          <p className="small text-secondary">
            Placement drive conducted successfully with multiple stages.
          </p>
        </div>

        {/* Stage Details Column */}
        <div className="col-md-4 col-sm-12">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Registration:</strong> {companyData.studentsRegistered}
            </li>
            <li className="list-group-item">
              <strong>Written Test:</strong> {companyData.stages.writtenTest}
            </li>
            <li className="list-group-item">
              <strong>Group Discussion:</strong>{" "}
              {companyData.stages.groupDiscussion}
            </li>
            <li className="list-group-item">
              <strong>Technical Interview:</strong>{" "}
              {companyData.stages.technicalInterview}
            </li>
            <li className="list-group-item">
              <strong>HR Round:</strong> {companyData.stages.hr}
            </li>
            <li className="list-group-item">
              <strong>Final Selected:</strong>{" "}
              <span className="text-success fw-semibold">
                {companyData.stages.finalSelected}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Students Table */}
      <div className="shadow-sm rounded p-4 bg-white">
        
        <div className="table-responsive">
          <table className="table table-striped table-hover table-bordered align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>ID Number</th>
                <th>Branch</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.id}</td>
                  <td>{student.branch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompanyDrivePage;
