import React from "react";
import Navbar from "./Navbar";
export default function Upcoming() {
  const companies = [
    {
      id: 1,
      name: "Medha Servo",
      logo: "tnpc_logo.jpeg",
      website: "https://medhaservo.com",
      status: "Registration Started",
    },
    {
      id: 2,
      name: "Infosys",
      logo: "infosys_logo.png",
      website: "https://www.infosys.com",
      status: "Not Started",
    },
    {
      id: 3,
      name: "TCS",
      logo: "tcs_logo.png",
      website: "https://www.tcs.com",
      status: "Registration Taken",
    },
    {
      id: 4,
      name: "Wipro",
      logo: "wipro_logo.png",
      website: "https://www.wipro.com",
      status: "Registration Started",
    },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case "Registration Started":
        return <span className="badge bg-warning text-dark px-3 py-2">{status}</span>;
      case "Registration Taken":
        return <span className="badge bg-success px-3 py-2">{status}</span>;
      default:
        return <span className="badge bg-secondary px-3 py-2">{status}</span>;
    }
  };

  return (
    <div className="container ">
        <Navbar Upcoming={true}/>

      <div className="row g-4">
        {companies.map((company) => (
          <div key={company.id} className="col-md-6 col-lg-4 mb-3">
            <div className="card shadow-sm p-3 rounded-4 border-0 h-100">
              
              {/* Company Header */}
              <div className="d-flex align-items-center mb-3">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="rounded-circle me-3"
                  style={{ width: "60px", height: "60px", objectFit: "cover" }}
                />
                <div>
                  <h5 className="fw-bold mb-1">{company.name}</h5>
                  {getStatusBadge(company.status)}
                </div>
              </div>

              {/* Website Link */}
              <div>
                <label className="fw-semibold text-muted">Company Website:</label>
                <p className="mb-0">
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-decoration-none"
                  >
                    {company.website}
                  </a>
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
