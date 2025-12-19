import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import React, { use } from 'react';
import "./Navbar.css";
import { useNavigate } from 'react-router-dom';
import { useAuth } from './Auth';

function Navbar(props) {
  const {user,login,logout}=useAuth();
  const navigate=useNavigate();
  return (
    <nav className="navbar navbar-expand-xl p-2">
      <div
        className="container-xl d-flex align-items-center justify-content-center shadow-lg bg-white"
        style={{ border: "none", borderRadius: "80px" }}
      >
        {/* Logo */}
        <a className="navbar-brand d-flex align-items-center mx-4" href="/">
          <img
          
            src="main_logo.png"
            alt="Logo"
            width="90"
            height="60"
            className="me-2" style={{      objectFit: "fill"}}
          />
        </a>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav items */}
        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item mx-3">
             <a
href={user?"/Companies":"/login"}
  className={`nav-link underline-hover ${props.Companies ? "active disabled-link" : ""}`}
  onClick={(e) => props.Companies && e.preventDefault()}
>Companies</a>
            </li>
            <li className="nav-item mx-3 active">
<a
  href={user?"/registrations":"/login"}
  className={`nav-link underline-hover ${props.registration ? "active disabled-link" : ""}`}
  onClick={(e) => props.registration && e.preventDefault()  }
>
  Registrations
</a>
            </li>
            <li className="nav-item mx-3">
              <a
  href={user?"/Stastics":"/login"}
  className={`nav-link underline-hover ${props.statistics ? "active disabled-link" : ""}`}
  onClick={(e) => props.statistics && e.preventDefault()}
> Statistics</a>
            </li>
            <li className="nav-item mx-3">
              <a
 href={user?"/upcoming_drives":"/login"}
  className={`nav-link underline-hover ${props.Upcoming ? "active disabled-link" : ""}`}
  onClick={(e) => props.Upcoming && e.preventDefault()}
>Upcoming Drive</a>
            </li>
            <li className="nav-item mx-3">
              <a
  href={"/contact_us"}
  className={`nav-link underline-hover ${props.Contact ? "active disabled-link" : ""}`}
  onClick={(e) => props.Contact && e.preventDefault()}
>Contact</a>
            </li>
            <li className="nav-item mx-3">
              <a
href={user?"/coordinators":"/login"}  className={`nav-link underline-hover ${props.Coordinators ? "active disabled-link" : ""}`}
  onClick={(e) => props.coordinator && e.preventDefault()}
>Coordinators</a>
            </li>
          </ul>
        </div>

       <li className="nav-item list-unstyled m-2 position-relative">
  {user ? (
    <div className="dropdown">
      <img
        src={localStorage.getItem("dp") || user.profile} // fallback to user.profile
        alt="User"
        className="rounded-circle shadow-sm dropdown-toggle"
        style={{
          width: "40px",
          height: "40px",
          objectFit: "cover",
          border: "2px solid #fff",
          cursor: "pointer",
        }}
        id="userDropdown"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      />
      <ul
        className="dropdown-menu dropdown-menu-end mt-2"
        aria-labelledby="userDropdown"
        style={{ minWidth: "120px" }}
      >
        <li>
          <button
            className="dropdown-item"
            onClick={() => {
              // Clear user session & localStorage
              localStorage.clear();
              // Call logout function from context if exists
              if (typeof logout === "function") logout();
              // Optionally reload or navigate
              window.location.href = "/login";
            }}
          >
            Logout
          </button>
        </li>
      </ul>
    </div>
  ) : (
<a href=" " ><i className="bi bi-person-circle w-100 h-100" style={{ fontSize: "32px", color: "#333" }} onClick={()=>navigate("/login")}></i> </a> )}
</li>

      </div>
    </nav>
  );
}

export default Navbar;
