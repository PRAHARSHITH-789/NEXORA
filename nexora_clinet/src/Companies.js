import React from "react";
import Navbar from "./Navbar";

function CompanyDriveStatusPage() {
  const companies = [
    {
      id: 1,
      name: "Medha Servo",
      logo: "tnpc_logo.jpeg",
      status: "Ongoing",
      registered: 120,
      writtenShortlisted: 80,
      gdShortlisted: 50,
      technicalShortlisted: 30,
      hrShortlisted: 15,
      finalSelected: 10,
    },
    {
      id: 2,
      name: "Infosys",
      logo: "infosys_logo.png",
      status: "Completed",
      registered: 200,
      writtenShortlisted: 120,
      gdShortlisted: 90,
      technicalShortlisted: 60,
      hrShortlisted: 40,
      finalSelected: 25,
    },
    {
      id: 3,
      name: "TCS",
      logo: "tcs_logo.png",
      status: "Not Started",
      registered: 0,
      writtenShortlisted: 0,
      gdShortlisted: 0,
      technicalShortlisted: 0,
      hrShortlisted: 0,
      finalSelected: 0,
    },
    {
      id: 4,
      name: "Medha Servo",
      logo: "tnpc_logo.jpeg",
      status: "Ongoing",
      registered: 120,
      writtenShortlisted: 80,
      gdShortlisted: 50,
      technicalShortlisted: 30,
      hrShortlisted: 15,
      finalSelected: 10,
    },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case "Ongoing":
        return <span className="badge bg-warning text-dark">{status}</span>;
      case "Completed":
        return <span className="badge bg-success">{status}</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  return (
    <div className="container ">
        <Navbar Companies={true}/>
      <h2 className="fw-bold text-center mb-4">Company Drives Overview</h2>

      <div className="table-responsive shadow-sm rounded-4 bg-white p-3">
        <table className="table align-middle table-hover text-center">
          <thead className="table-primary">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Company</th>
              <th scope="col">Drive Status</th>
              <th scope="col">Registered</th>
              <th scope="col">Written Test</th>
              <th scope="col">GD</th>
              <th scope="col">Technical</th>
              <th scope="col">HR</th>
              <th scope="col" className="text-success">Final Selected</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((company, index) => (
              <tr key={company.id}>
                <td className="fw-bold">{index + 1}</td>
                <td className="d-flex align-items-center justify-content-center">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="rounded-circle me-2"
                    style={{ width: "45px", height: "45px", objectFit: "cover" }}
                  />
                  <span><a href="/companyDrivePage">{company.name}</a></span>
                </td>
                <td>{getStatusBadge(company.status)}</td>
                <td>{company.registered}</td>
                <td>{company.writtenShortlisted}</td>
                <td>{company.gdShortlisted}</td>
                <td>{company.technicalShortlisted}</td>
                <td>{company.hrShortlisted}</td>
                <td className="fw-bold text-success">{company.finalSelected}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CompanyDriveStatusPage;
