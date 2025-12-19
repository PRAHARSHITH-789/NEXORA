import React, { useState } from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer
} from "recharts";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { useAuth } from "./Auth";

export default function Statistics() {
  const { user } = useAuth();
  const [filters, setFilters] = useState({
    branch: "",
    gender: "",
    year: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedFilters = { ...filters, [name]: value };
    setFilters(updatedFilters);
  };

  const navigate = useNavigate();

  const datas = [
    { name: "OFF CAMPUS", Placed: 590, color: "plum" },
    { name: "ON CAMPUS", Placed: 595, color: "lightseagreen" },
  ];

  const data = [
    { name: "CSE", Placed: 590, color: "blue" },
    { name: "ECE", Placed: 290, color: "green" },
    { name: "EEE", Placed: 868, color: "yellow" },
    { name: "MECH", Placed: 68, color: "purple" },
    { name: "CIVIL", Placed: 68, color: "orange" },
  ];

 const placedstudents = [
  {
    name: "Sai Sandeep",
    company: "radiogeet.webp",
    package: "6 LPA",
    profile: "test.jpg",
    gender: "Male",
    branch: "CSE",
    yearPassedOut: 2023,
  },
  {
    name: "Srikanth",
    company: "ceremorphic.jpeg",
    package: "13.5 LPA",
    profile: "test.jpg",
    gender: "Male",
    branch: "ECE",
    yearPassedOut: 2024,
  },
  {
    name: "P Nani",
    company: "infosys.webp",
    package: "12 LPA",
    profile: "test.jpg",
    gender: "Male",
    branch: "EEE",
    yearPassedOut: 2023,
  },
  {
    name: "Praharshith",
    company: "radiogeet.webp",
    package: "12 LPA",
    profile: "test.jpg",
    gender: "Male",
    branch: "ECE",
    yearPassedOut: 2024,
  },
  {
    name: "Mounika",
    company: "tcs_logo.png",
    package: "8 LPA",
    profile: "student1.jpg",
    gender: "Female",
    branch: "CSE",
    yearPassedOut: 2023,
  },
  {
    name: "Harsha Vardhan",
    company: "wipro_logo.png",
    package: "10 LPA",
    profile: "student2.jpg",
    gender: "Male",
    branch: "MECH",
    yearPassedOut: 2022,
  },
  {
    name: "Keerthana",
    company: "accenture_logo.png",
    package: "9 LPA",
    profile: "student3.jpg",
    gender: "Female",
    branch: "CIVIL",
    yearPassedOut: 2024,
  },
  {
    name: "Rahul Reddy",
    company: "hcl_logo.png",
    package: "7 LPA",
    profile: "student4.jpg",
    gender: "Male",
    branch: "EEE",
    yearPassedOut: 2023,
  },
  {
    name: "Sneha",
    company: "deloitte_logo.png",
    package: "11 LPA",
    profile: "student5.jpg",
    gender: "Female",
    branch: "ECE",
    yearPassedOut: 2022,
  },
  {
    name: "Vikas Kumar",
    company: "zoho_logo.png",
    package: "10 LPA",
    profile: "student6.jpg",
    gender: "Male",
    branch: "CSE",
    yearPassedOut: 2024,
  },
];


  return (
    <>
      <Navbar statistics={true} />
      <div className="d-flex justify-content-end align-items-center right-3" style={{
    position:"absolute",
    right:"10%"
  }}>
    <label className="mx-4 ">Passed Out Year:</label>
  <select className="form-select w-auto" >
    <option value="2020">2020</option>
    <option value="2021">2021</option>
    <option value="2022">2022</option>
    <option value="2023">2023</option>
  </select>
</div>

      <div className="container my-4">
      

        {/* 📊 Charts Section */}
        <div className="row justify-content-center align-items-center">
            
          {/* Pie Chart */}
          <div className="col-xl-5 col-lg-6 col-md-8 col-sm-12 p-3 shadow-lg m-3 bg-white rounded-4 text-center">
            <h5 className="mb-3 fw-bold">On-Campus vs Off-Campus Placement</h5>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie data={datas} dataKey="Placed" nameKey="name" outerRadius={120}>
                  {datas.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="col-xl-5 col-lg-6 col-md-8 col-sm-12 p-3 shadow-lg m-3 bg-white rounded-4 text-center">
            <h5 className="mb-3 fw-bold">Branch-wise Placement Statistics</h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="4 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Placed" label>
                  {data.map((val, index) => (
                    <Cell key={`cell-${index}`} fill={val.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 🧑‍🎓 Placed Students */}
        <div
          className="container-xl shadow-sm p-4 rounded-4 mb-5"
          style={{ backgroundColor: "#f5f5f5" }}
        >
           <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold mb-0">Our Placed Students</h2>
          </div>   {/* 🔍 Filter Section */}
        <div className="card shadow-sm p-4 mb-5 rounded-4 bg-white">
          <h5 className="fw-bold mb-3 text-center">Filter Placement Data</h5>
          <div className="row g-4 justify-content-center">
            <div className="col-md-4 col-sm-6">
              <label className="form-label fw-semibold">Select Branch</label>
              <select
                name="branch"
                className="form-select"
                value={filters.branch}
                onChange={handleChange}
              >
                <option value="">All Branches</option>
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="MECH">MECH</option>
                <option value="CIVIL">CIVIL</option>
              </select>
            </div>

            <div className="col-md-4 col-sm-6">
              <label className="form-label fw-semibold">Select Gender</label>
              <select
                name="gender"
                className="form-select"
                value={filters.gender}
                onChange={handleChange}
              >
                <option value="">All</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="col-md-4 col-sm-6">
              <label className="form-label fw-semibold">Passed Out Year</label>
              <select
                name="year"
                className="form-select"
                value={filters.year}
                onChange={handleChange}
              >
                <option value="">All Years</option>
                
                <option value="2021">2021</option>
                <option value="2022">2022</option>
                <option value="2023">2023</option>
                 <option value="2024">2024</option>
                <option value="2025">2025</option>


                
              </select>
            </div>
          </div>
        </div>
          

          <div className="row justify-content-center">
            {placedstudents
  .filter((data) => 
    (filters.branch === "" || filters.branch === "All" || data.branch === filters.branch) &&
    (filters.gender === "" || filters.gender === "All" || data.gender === filters.gender) &&
    (filters.year === "" || filters.year === "All" || data.yearPassedOut === parseInt(filters.year))
  )
  .map((data, index) => (
              <div key={index} className="col-md-4 col-lg-3 col-sm-6 mb-4 d-flex justify-content-center">
                <div
                  className="card shadow-lg border-0 rounded-4 text-center w-100"
                  style={{ backgroundColor: "#F0E6E6" }}
                >
                  <div className="d-flex justify-content-center align-items-center mt-3">
                    <img
                      src={data.company}
                      alt="Company Logo"
                      className="rounded-3"
                      style={{ width: "100px", height: "50px", objectFit: "cover" }}
                    />
                  </div>

                  <div className="position-relative mt-3">
                    <img
                      src={data.profile}
                      alt="Student"
                      className="rounded-circle mx-auto d-block shadow-sm"
                      style={{
                        width: "120px",
                        height: "120px",
                        objectFit: "cover",
                        border: "4px solid #fff",
                      }}
                    />
                    <span
                      className="position-absolute start-50 translate-middle-x bg-success text-white px-3 py-1 rounded-pill shadow-sm"
                      style={{
                        bottom: "-10px",
                        fontSize: "13px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {data.package}
                    </span>
                  </div>

                  <div className="card-body">
                    <h5 className="card-title fw-bold mb-1">{data.name}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
