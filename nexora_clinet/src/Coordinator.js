import React, { useEffect, useState } from "react";
import SimpleMarkedCalendar from "./calendar";
import Navbar from "./Navbar";
import "./Navbar.css";
import "./Coordinator.css";
import TodoList from "./Todo";
import Studentsco from "./students-co";
import ConnectWithCompanies from "./connect";
import LetsFindHiring from "./letsfindhiring";
import TodoList_com from "./Todo_cmpt";
import axios from "axios";

export default function Coordinator() {
  // State variables
  const [view, setView] = useState("To Do List");
  const [details, setDetails] = useState([]);
  const [hovered, setHovered] = useState(null);

  // 🧩 Fetch coordinator details from backend
  useEffect(() => {
    const fetchCoordinatorDetails = async () => {
      try {
        const response = await axios.get("http://localhost:5000/coordinators/get-coord", {
          params: { email: localStorage.getItem("email") },
        });

        const accessItems = response.data.data[0]?.accessitem || [];
        setDetails(accessItems);
        console.log("Fetched coordinator data:", accessItems);
      } catch (err) {
        console.error("Error fetching coordinator details:", err);
      }
    };

    // fetchCoordinatorDetails();
  }, []);

  // Debug updated details
  useEffect(() => {
    console.log("Updated details:", details);
  }, [details]);

  // 🧩 View rendering logic
  const renderView = (v) => {
    switch (v) {
      case "Coordinator":
        return <Studentsco />;
      case "To Do List":
        return <TodoList />;
      case "Completed":
        return <TodoList_com />;
      case "Connect with Companies":
        return <ConnectWithCompanies />;
      case "Lets find Hiring?":
        return <LetsFindHiring />;
      default:
        return <div>Select a view</div>;
    }
  };

  // 🧩 All possible navigation items
  const navitems = [
    { item: "Coordinator" },
    { item: "To Do List" },
    { item: "Completed" },
    { item: "Connect with Companies" },
    { item: "Lets find Hiring?" },
  ];

  // 🧩 Sample data (used by Studentsco probably)
  const data = [
    { name: "Praharshith V M V S", id: "22091A04A5", branch: "ECE", year: "3rd", allowed: true, task: ["poster creation imgin", "poster creation imgin"] },
    { name: "Rakesh Kumar", id: "22091A05B2", branch: "CSE", year: "2nd", allowed: false, task: ["poster creation imgin", "poster creation imgin"] },
    { name: "Anjali Sharma", id: "22091A03C8", branch: "EEE", year: "4th", allowed: true, task: ["poster creation imgin", "poster creation imgin"] },
    { name: "Kiran Rao", id: "22091A01F6", branch: "MECH", year: "1st", allowed: false, task: [] },
    { name: "Sneha Reddy", id: "22091A02D1", branch: "CIVIL", year: "3rd", allowed: true, task: [] },
  ];

  // Calculate max tasks (optional use)
  const maxTasks = Math.max(
    ...data.map((student) => (Array.isArray(student.task) ? student.task.length : 0))
  );

  return (
    <>
      {/* Top Navbar */}
      <Navbar Coordinators={true} />

      <div className="container-fluid my-3">
        <div className="row g-3">
          {/* Left Column: Table and inner nav */}
          <div className="col-lg-8 col-sm-12 shadow-sm rounded-3 p-3">
            {/* Sub Navigation */}
            <nav className="navbar navbar-expand-xl p-2 mb-3">
              <div className="container-xl d-flex align-items-center justify-content-between">
                <button
                  className="navbar-toggler"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#navbars"
                  aria-controls="navbarNav"
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
                  <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse justify-content-center" id="navbars">
                  <ul className="navbar-nav">
                    {navitems.map((nav, index) =>
                      (details.includes(nav.item)|| nav.item=="To Do List" || nav.item=="Completed" || nav.item=="Connect with Companies"|| nav.item=="Lets find Hiring?"||nav.item=="Coordinator" ) ? (
                        <li
                          key={index}
                          className={`nav-item d-flex justify-content-center w-auto mx-3 my-2 rounded-pill text-white bg-${
                            view === nav.item
                              ? "info"
                              : hovered === nav.item
                              ? "warning"
                              : "danger"
                          }`}
                          onMouseEnter={() => setHovered(nav.item)}
                          onMouseLeave={() => setHovered(null)}
                        >
                          <a
                            className="nav-link text-white"
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              setView(nav.item);
                            }}
                          >
                            {nav.item}
                          </a>
                        </li>
                      ) : null
                    )}
                  </ul>
                </div>
              </div>
            </nav>

            {/* Render selected view */}
            {renderView(view)}
          </div>

          {/* Right Column: Calendar */}
          <div className="col-lg-4 col-sm-12 shadow-sm rounded-3 p-3">
            <SimpleMarkedCalendar />
          </div>
        </div>
      </div>
    </>
  );
}
