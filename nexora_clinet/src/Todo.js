import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import "./Navbar.css";
import "./Coordinator.css";
import axios from "axios";

export default function TodoList(props) {
  const [tasks, setTasks] = useState([]);

  // Handle completing a task
 const handleComplete = async (taskId) => {
  try {
    // ✅ Use query param, not path param
    const response = await axios.post(
      `http://localhost:5000/todos/Todo-complete?task=${taskId}`
    );

    if (response.status === 200) {
      alert("✅ Task marked as completed!");

      // ✅ Option 1: Update local state
      setTasks((prev) => prev.filter((task) => task._id !== taskId));

      // ✅ Option 2 (optional): Refresh completed tasks automatically
      // const completedResponse = await axios.get(`http://localhost:5000/todos/Todo-complete?email=${userEmail}`);
      // setCompletedTasks(completedResponse.data.data);
    } else {
      alert("❌ Failed to complete task");
    }
  } catch (err) {
    console.error("Error completing task:", err);
    alert("⚠️ Server error while marking task complete");
  }
};

  // Fetch tasks from backend
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const userEmail = localStorage.getItem("email");
        if (!userEmail) return;

        const response = await axios.get(
          "http://localhost:5000/todos/Todo-get",
          { params: { email: userEmail } }
        );

        setTasks(response.data.data || []);
      } catch (err) {
        console.error("Error fetching tasks:", err);
      }
    };

    fetchTasks();
  }, []);

  return (
    <>
      <div className="container my-4">
        <div className="table-responsive shadow-sm rounded-3 bg-white p-3">
          <table className="table align-middle table-hover text-center">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th>Task Name</th>
                <th>Assigned To</th>
                <th>Deadline</th>
                <th>Completed</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length > 0 ? (
                tasks.map((task, index) => (
                  <tr
                    key={task._id || index}
                    className={task.completed ? "table-success" : ""}
                  >
                    <td>{index + 1}</td>
                    <td className="text-start">{task.taskname}</td>
                    <td>{task.coordinators?.[0] || "N/A"}</td>
                    <td>{task.Deadline}</td>
                    <td>
                      {task.completed ? (
                        <span className="text-success fw-bold">✅ Done</span>
                      ) : (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleComplete(task._id)}
                        >
                          Complete
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No tasks found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
