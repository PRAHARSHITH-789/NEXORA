import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function Footer() {
  return (
    <footer
      className="text-white py-2"
      style={{
        backgroundColor: "#e3f2fd", // light blue
        fontSize: "14px",
        bottom:0,
        position:"relative"
        
      }}
    >
      <div className="container d-flex flex-column flex-sm-row text-dark justify-content-between align-items-center text-center text-sm-start">
        
        {/* Left side */}
        <div>
            <img src="tnpc_logo.jpeg" style={{width:"20px"}}/>
          Training & Placement Cell, RGUKT-Srikakulam | 
          <i className="bi bi-telephone-fill ms-2 me-1"></i> +91 98765 43210
        </div>

        {/* Right side */}
        <div className="mt-2 mt-sm-0 d-flex align-items-center  gap-3">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-info"
          >
            <i className="bi bi-linkedin w-25 h-25s "></i>
          </a>
          <a href="mailto:placement@rguktsklm.ac.in" className="text-dark">
          <img 
  src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Gmail_Icon.png" 
  alt="Gmail" 
  width="20" 
  height="20" 
/>
          </a>
          <a
            href="https://rguktsklm.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-dark"
          >
            <i className="bi bi-globe"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
