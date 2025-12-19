import React, { useEffect, useState } from "react";
import { Phone, Mail } from "lucide-react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ConnectWithCompanies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch from backend
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await axios.get("http://localhost:5000/companies/get-companies");
        setCompanies(response.data.data || []);
      } catch (err) {
        console.error("Error fetching companies:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  return (
    <div className="container my-4 shadow-sm rounded-4 p-4 bg-white">

      {loading ? (
        <p className="text-center text-muted">Loading companies...</p>
      ) : (
        <div
          className="table-responsive rounded-3"
          style={{ maxHeight: "600px", maxWidth:"100%", overflowY: "auto",overflowX:"auto" }}
        >
          <table className="table table-hover align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th style={{ width: "5%" }}>#</th>
                <th style={{ width: "25%" }}>Company Name</th>
                <th style={{ width: "15%" }}>HR Name</th>
                <th style={{ width: "5%" }}>Call</th>
                <th style={{ width: "5%" }}>Mail</th>
                <th style={{ width: "10%" }}>Status</th>
                <th style={{ width: "15%" }}>Response</th>
                <th style={{ width: "15%" }}>Last Contact</th>
              </tr>
            </thead>

            <tbody>
              {companies.length > 0 ? (
                companies.map((company, index) => (
                  <tr key={company._id || index}>
                    <td className="fw-bold">{index + 1}</td>
                    <td className="fw-semibold text-start" ><a href={`${company.website}`} target="_blank">{company.companyName}</a></td>
                    <td>{company.hrName}</td>
                    <td>
                      <a
                        href={`tel:${company.phone}`}
                        className="text-success fs-5"
                        title={company.phone}
                      >
                        <Phone />
                      </a>
                    </td>
                    <td>
                      <a
                        href={`mailto:${company.email}`}
                        className="text-danger fs-5"
                        title={company.email}
                      >
                        <Mail />
                      </a>
                    </td>
                    <td>
                      {company.status.called && company.status.mailed ? (
                        <span className="badge bg-success">Called & Mailed</span>
                      ) : company.status.called ? (
                        <span className="badge bg-info">Called</span>
                      ) : company.status.mailed ? (
                        <span className="badge bg-warning text-dark">Mailed</span>
                      ) : (
                        <span className="badge bg-secondary">Not Contacted</span>
                      )}
                    </td>
                    <td>
                      {company.response?.toLowerCase().includes("open") ? (
                        <span className="text-success fw-semibold">{company.response}</span>
                      ) : (
                        <span className="text-danger">{company.response}</span>
                      )}
                    </td>
                    <td>{company.lastContact}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center text-muted">
                    No companies found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
