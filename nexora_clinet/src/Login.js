import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./Auth";
import axios from "axios";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode"; // updated import for v4+

function Login() {
  const [userlogin, setUserLogin] = useState({
    email: "",
    password: "",
    name: "",
    profile: "",
  });

  const { login } = useAuth();
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserLogin((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/login", userlogin);
      if (response.status === 200) {
        login(userlogin.email); // Store user in context
        navigate("/");
      } else {
        alert(response.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert(error);
    }
  };

  // Handle Google login
  const handleSuccess = async (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    const email = decoded.email;
    const domain = email.split("@")[1];

    if (domain === "rguktsklm.ac.in") {
      // Build user object
      const googleUser = {
        email: decoded.email,
        name: decoded.name,
        profile: decoded.picture,
        password:"google_login"
      };

      login(googleUser.email, googleUser.name, googleUser.profile);

      try {
        // Send to backend
        const response = await axios.post("http://localhost:5000/login", googleUser);
        if ((response.status === 200) ||(response.status== 201)) {
          navigate("/"); // success
        } else {
          alert(response.data.message || "Invalid credentials");
        }
      } catch (error) {
        console.error("Google login error:", error);
        alert(error);
      }
    } else {
      alert("Please login with a company email.");
    }
  };

  const handleError = () => {
    console.log("Login Failed");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#f5f5f5" }}
    >
      <div className="col-12 col-lg-4 p-4">
        <div className="card shadow-sm h-100 p-4">
          <img
            src="main_logo.png"
            alt="Main Logo"
            className="mx-auto mb-3 d-block"
            style={{ width: "100px" }}
          />

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email address</label>
              <input
                type="email"
                name="email"
                className="form-control"
                id="email"
                placeholder="Enter email"
                value={userlogin.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                id="password"
                placeholder="Enter password"
                value={userlogin.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-3">Login</button>
          </form>

          <div className="d-flex align-items-center mb-3">
            <hr className="flex-grow-1" />
            <span className="mx-2 text-muted">OR</span>
            <hr className="flex-grow-1" />
          </div>

          {/* Google Login */}
          <GoogleOAuthProvider clientId="226138521359-5tddg5qjnhtm9alqp9obolo6ckr569pf.apps.googleusercontent.com">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <GoogleLogin onSuccess={handleSuccess} onError={handleError} className="w-100"/>
            </div>
          </GoogleOAuthProvider>
        </div>
      </div>
    </div>
  );
}

export default Login;
