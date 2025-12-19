import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Studentsco() {
  const [studentsco, setstudentsco] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/coordinators/get-coord");
        console.log("Fetched data:", response.data);
        setstudentsco(response.data.data || []);
      } catch (err) {
        console.error("Error fetching coordinators:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      {/* Table */}
      <div
        className="table-responsive shadow-sm rounded-3 bg-white p-3"
        style={{
          maxWidth: "100%",
          maxHeight: "600px",
          overflowX: "auto",
          overflowY: "auto",
        }}
      >
        <table
          className="table align-middle table-hover text-center"
          style={{ minWidth: "1300px" }}
        >
          <thead className="table-primary">
            <tr>
              <th style={{ width: "5%" }}>#</th>
              <th style={{ width: "12%" }}>Name</th>
              <th style={{ width: "10%" }}>ID</th>
              <th style={{ width: "8%" }}>Branch</th>
              <th style={{ width: "8%" }}>Year</th>
              <th style={{ width: "5%" }} className="text-success">
                Task
              </th>
              <th style={{ width: "10%" }}>Phone</th>
              <th style={{ width: "20%" }} className="text-success text-center">
                Assigned Task
              </th>
            </tr>
          </thead>

          <tbody>
            {studentsco.length > 0 ? (
              studentsco.map((student, index) => (
                <tr key={student._id || index}>
                  <td className="fw-bold">{index + 1}</td>
                  <td className="fw-semibold text-start">
                    <a href="#">{student.name}</a>
                  </td>
                  <td>{student.id}</td>
                  <td>{student.branch}</td>
                  <td>{student.year}</td>
                  <td style={{ fontSize: "22px" }}>
                    {student.task ? (
                      <span className="text-success">✅</span>
                    ) : (
                      <span className="text-danger">✗</span>
                    )}
                  </td>
                  <td>{student.phone || "-"}</td>

                  {/* Render tasks dynamically */}
                  <td style={{ fontSize: "16px", textAlign: "left" }}>
                    {student.taskassigned && student.taskassigned.length > 0 ? (
                      student.taskassigned.map((t, i) => (
                        <div key={i}>
                          {i + 1}. {t}
                        </div>
                      ))
                    ) : (
                      <div>-</div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center text-muted">
                  No coordinators found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
