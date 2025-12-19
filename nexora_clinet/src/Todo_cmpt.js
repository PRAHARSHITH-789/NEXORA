import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import "./Navbar.css";
import "./Coordinator.css";
import axios from "axios";

export default function TodoList_com() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const userEmail = localStorage.getItem("email");
        if (!userEmail) return;

        const response = await axios.get(
          "http://localhost:5000/todos/Todo-complete", // ✅ use a dedicated GET route
          { params: { email: userEmail } }
        );

        console.log("Fetched completed tasks:", response.data);
        setTasks(response.data.data || []);
      } catch (err) {
        console.error("Error fetching completed tasks:", err);
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="container my-4">
      <div className="table-responsive shadow-sm rounded-3 bg-white p-3">
        <table className="table align-middle table-hover text-center">
          <thead className="table-primary">
            <tr>
              <th>#</th>
              <th>Task Name</th>
              <th>Assigned To</th>
              <th>Completed-Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length > 0 ? (
              tasks.map((task, index) => (
                <tr key={task._id || index} className="table-success">
                  <td>{index + 1}</td>
                  <td className="text-start ">{task.taskname}</td>
                  <td>
                    { task.coordinators.map((data,index)=>{
                      return (
                      < li  type="none" className="text-start p-2">{index+1 + " " + data|| "N/A"}<br/>
                    </li>)})}
                    </td>
                  <td>{new Date(task.
DateofComplete).toLocaleDateString()}</td>
                  <td>
                    <i className="text-success fw-bold">✅ Done</i>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No completed tasks found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
