import React from "react";
import Navbar from "./Navbar";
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
import Footer from "./Footer";
import { useAuth } from "./Auth";

export default function Home() {
const navigate=useNavigate();
const {user}=useAuth();

    const placedstudents=[
        
        {name:"SaiSandeep",company:"radiogeet.webp",package:"6LPA",profile:"test.jpg"},
        {name:"Srikanth",company:"ceremorphic.jpeg",package:"13.5LPA",profile:"test.jpg"},
        {name:" P Nani",company:"infosys.webp",package:"12LPA",profile:"test.jpg"},
        {name:"Praharshith",company:"radiogeet.webp",package:"12LPA",profile:"test.jpg"},
       ]
       const companies=[
        { name:"ceremorphic.jpeg"},
        {name:"radiogeet.webp"},
        {name:"infosys.webp"},
        {name:"moschip.jpeg"},
         { name:"ceremorphic.jpeg"},
        {name:"radiogeet.webp"},
       ]
  const datas = [
    { name: "OFF CAMPUS", Placed: 590, color: "plum" },
    { name: "ON CAMPUS", Placed: 595, color: "lightseagreen" },
  ];
const Ourteam=[
    {name:"Dr H S Varaprasad",desig:"Incharge-TNPC" ,profile:"hsvprasad.jpeg",link:"https://www.linkedin.com/in/dr-h-srinivasa-varaprasad-3481aa149"},
    {name:"Shaik Jaheeda ",desig:"Jr Assistant-TNPC" ,profile:"jaheeda.jpg"},
    {name:"Praharshith Vakkapatla",desig:"EITP-INTERN" ,profile:"praharshith.jpg" ,link:"https://www.linkedin.com/in/praharshith-vakkapatla-55227a244/"},
]
  const data = [
    { name: "CSE", Placed: 590, color: "blue" },
    { name: "ECE", Placed: 290, color: "green" },
    { name: "EEE", Placed: 868, color: "yellow" },
    { name: "MECH", Placed: 68, color: "purple" },
    { name: "CIVIL", Placed: 68, color: "orange" },
  ];

  return (<React.Fragment className="container container-fluid-xl  d-flex align-items-center justify-content-center">
 <Navbar/>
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
    <div className="row justify-content-center align-items-center m-3">
      {/* Pie Chart */}
      <div className="col-xl-5 col-lg-6 col-md-8 col-sm-12 p-3 shadow-lg m-3 bg-white rounded-4 text-center">
        <h5 className="mb-3">On-Campus vs Off-Campus Placement</h5>
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={datas}
              dataKey="Placed"
              nameKey="name"
              outerRadius={120}
             
            >
              {datas.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip/>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="col-xl-5 col-lg-6 col-md-8 col-sm-12 p-3 shadow-lg m-3 bg-white rounded-4 text-center">
        <h5 className="mb-3">Branch-wise Placement Statistics</h5>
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
    
   {/* {this is total stastics}  */}

  <div className="  row justify-content-center align-items-center mx-3  h-50 my-2 bg-light">
<div
  className="col-sm-4 col-lg-2 shadow-lg text-info text-center p-2 rounded-4 m-2 "
  style={{ borderLeft: "4px solid blue" }}
>
  <li className="p-2 h6 list-unstyled">Total Companies</li>
  <li className="fs-5 fw-bold list-unstyled">25</li>
</div>


<div
  className="col-sm-4 col-lg-2 shadow-lg text-danger text-center p-2 rounded-4 m-2"
  style={{ borderLeft: "4px solid red" }}
>
  <li className="p-2 h6 list-unstyled">Total Students Placed</li>
  <li className="fs-5 fw-bold list-unstyled">25</li>
</div>
 

 <div
  className="col-sm-4 col-lg-2 shadow-lg text-primary text-center p-2 rounded-4 m-2"
  style={{ borderLeft: "4px solid " }}
>
  <li className="p-2 h6 list-unstyled">Highest Package</li>
  <li className="fs-5 fw-bold list-unstyled">25</li>
</div>
 
  <div
  className="col-sm-4 col-lg-2 shadow-lg text-success text-center p-2 rounded-4 m-2"
  style={{ borderLeft: "4px solid " }}
>
  <li className="p-2 h6 list-unstyled">Average Package</li>
  <li className="fs-5 fw-bold list-unstyled">25</li>
</div>
  </div>
 


    {/* this is for companies visited */}

<div
  className="container container-fluid-xl shadow-sm p-4 rounded-4 mb-5"
  style={{ backgroundColor: "#f5f5f5" }}
>
  {/* Header */}
  <div className="d-flex justify-content-between align-items-center mb-4">
    <h2 className="mb-0">Companies Visited</h2>
    <a href="" onClick={()=>navigate(user?"/Companies":"/login")} className="text-warning text-decoration-none fw-semibold">
      View More <i className="bi bi-arrow-bar-right"></i>
    </a>
  </div>

  {/* Company Logos Grid */}
  <div className="row justify-content-center g-4">
    {companies.map((data, index) => (
      <div
        key={index}
        className="col-6 col-sm-4 col-md-3 col-lg-2 d-flex justify-content-center"
      >
        <a
          href={data.link || "https://www.ceremorphic.com"}
          target="_blank"
          rel="noopener noreferrer"
          className="d-block text-center"
          style={{
            border: "none",
            borderRadius: "20%",
            transition: "transform 0.3s ease",
          }}
        >
          <img
            src={data.name}
            alt={data.alt || "Company"}
            className="img-fluid shadow-sm"
            style={{
              borderRadius: "20%",
              width: "120px",
              height: "120px",
              objectFit: "contain",
              backgroundColor: "#fff",
              padding: "10px",
            }}
          />
        </a>
      </div>
    ))}
  </div>
</div>



{/* this is for placed students  */}
<div
  className="container-xl shadow-sm p-4 rounded-4 mb-5"
  style={{ backgroundColor: "#f5f5f5" }}
>
  {/* Header Section */}
  <div className="d-flex justify-content-between align-items-center mb-4">
    <h2 className="fw-bold mb-0">Selected students</h2>
    <a href="" onClick={()=>navigate(user?"/stastics":"/login")} className="text-warning text-decoration-none fw-semibold">
      View More <i className="bi bi-arrow-bar-right"></i>
    </a>
  </div>

  {/* Placed Students Cards */}
  <div className="row justify-content-center">
    {placedstudents.map((data, index) => (
      <div
        key={index}
        className="col-md-4 col-lg-3 col-sm-6 mb-4 d-flex justify-content-center"
      >
        <div
          className="card shadow-lg border-0 rounded-4 text-center w-100"
          style={{ backgroundColor: "#F0E6E6" }}
        >
          {/* Company Logo */}
          <div className="d-flex justify-content-center align-items-center mt-3">
            <img
              src={data.company}
              alt="Company Logo"
              className="rounded-pill rounded-3"
              style={{ width: "100px", height: "50px", objectFit: "cover" }}
            />
          </div>

          {/* Student Image + Package Label */}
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

          {/* Student Name */}
          <div className="card-body ">
            <h5 className="card-title fw-bold mb-1">{data.name}</h5>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
{/* this is our team */}
<div
  className="container container-fluid-xl shadow-sm p-4 rounded-4 mb-5"
  style={{ backgroundColor: "#f3e5f5" }}
>
  <div className="d-flex justify-content-between align-items-center mb-4">
    <h2 className="fw-bold mb-0">TEAM TNPC</h2>
  </div>

  <div className="row justify-content-center">
    {Ourteam.map((data, index) => (
      <div
        key={index}
        className="col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center"
      >
        <a
          href={data.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-decoration-none w-100"
        >
          <div
            className="card shadow-lg border-0 rounded-4 text-center w-100"
            style={{ backgroundColor: "#e6fffa" }}
          >
            {/* Company Logo */}
            <div className="d-flex justify-content-center align-items-center mt-3">
              <img
                src="tnpc_logo.png"
                alt="Company Logo"
                className="rounded-pill"
                style={{ width: "100px", height: "50px", objectFit: "fill" }}
              />
            </div>

            {/* Student Image */}
            <div className="position-relative mt-3">
              <img
                src={data.profile}
                alt={data.name}
                className="rounded-circle mx-auto d-block shadow-sm"
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                  border: "4px solid #fff",
                }}
              />
            </div>

            {/* Student Name & Designation */}
            <div className="card-body">
              <h5 className="card-title fw-bold mb-1">{data.name}</h5>
              <p className="mb-0">{data.desig}</p>
            </div>
          </div>
        </a>
      </div>
    ))}
  </div>
</div>

  

    </React.Fragment>
  );
}
