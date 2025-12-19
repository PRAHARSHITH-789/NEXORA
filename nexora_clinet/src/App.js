import React ,{useEffect} from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import RegistrationPage from "./Registration";
import Navbar from './Navbar';
import Home from './Home';
import CompanyDrivePage from "./Companydrive";
import Contact from "./Contact_us";
import Statistics from "./Stastics";
import JobDetailsPage from "./Job";
import Login from './Login'; // optional if you have login component
import Footer from "./Footer";
import CompanyDriveStatusPage from "./Companies";
import { AuthProvider } from "./Auth";
import Upcoming from "./upcoming_drives";
import Coordinators from "./Coordinator";
import AddCoordinator from "./AddCoord";
function App() {
  // runs only once

  return (
    <Router>
      <div>
       

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registrations" element={<RegistrationPage/>}/>
          <Route path="/AddCoordi" element={<AddCoordinator/>}/>
                    <Route path="/JobProfile" element={<JobDetailsPage/>}/>
          <Route path="/Companies" element={<CompanyDriveStatusPage/>}/>
          <Route path="/Stastics" element={<Statistics/>}/>
          <Route path="/Contact_us" element={<Contact/>}/>
          <Route path="/upcoming_drives" element={<Upcoming/>}></Route>
          <Route path="/coordinators" element={<Coordinators/>}></Route>
          <Route path="/companyDrivePage" element={<CompanyDrivePage/>}/>
        </Routes>
        <Footer/>
      </div>
    </Router>
  );
}

export default App;
