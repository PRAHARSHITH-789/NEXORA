import React, { useState, useRef, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./CalendarStyles.css";
import axios from "axios";

function SimpleMarkedCalendar() {
  const [markedDates, setMarkedDates] = useState([]);
  const [task, setTask] = useState({
    taskname: "",
    Deadline: "",
    coordinators: [],
    accessitems: [], // ✅ no "ALL" by default
  });
  const [refresh, setRefresh] = useState(false);
  const [coordinator, setCoordinator] = useState("");
  const [date, setDate] = useState("");
  const [gearOpen, setGearOpen] = useState(false);
  const gearRef = useRef(null);
  const [student, setstudents] = useState([]);

  // options for accessitems shown in gear dropdown
  const accessOptions = [
    "Lets find Hiring?",
    "Connect with Companies",
    "Coordinator",
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/coordinators/get-coord");
        setstudents(response.data.data || []);
      } catch (err) {
        console.error("Error fetching coordinators:", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (gearRef.current && !gearRef.current.contains(e.target)) setGearOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userEmail = localStorage.getItem("email");
        if (!userEmail) return;
        const response = await axios.get("http://localhost:5000/todos/Todo-get", {
          params: { email: userEmail },
        });
        const todos = response.data.data;
        const marks = todos.map((t) => ({
          date: t.Deadline,
          task: t.taskname,
          coordinator: t.coordinators?.[0] || "",
          accessitems: t.accessitems,
        }));
        setMarkedDates(marks);
        // Show latest task in form
        if (todos.length > 0) {
          const latest = todos[todos.length - 1];
          setTask({
            taskname: latest.taskname,
            Deadline: latest.Deadline,
            coordinators: latest.coordinators,
            accessitems: latest.accessitems || [],
          });
        }
      } catch (err) {
        console.error("Error fetching tasks:", err);
      }
    };
    fetchData();
  }, [refresh]);

  const formatDate = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleDayClick = (d) => {
    const formatted = formatDate(d);
    setDate(formatted);
    setTask((prev) => ({ ...prev, Deadline: formatted }));
  };

  const tileClassName = ({ date: tileDate, view }) => {
    if (view !== "month") return null;
    const key = formatDate(tileDate);
    return markedDates.some((m) => m.date === key) ? "marked-day" : null;
  };

  const tileContent = ({ date: tileDate, view }) => {
    if (view !== "month") return null;
    const key = formatDate(tileDate);
    const entry = markedDates.find((m) => m.date === key);
    if (!entry) return null;
    return (
      <div
        className="tile-tooltip"
        title={`Task: ${entry.task}\nCoordinator: ${entry.coordinator}\nAccess: ${entry.accessitems?.join(", ")}`}
      />
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleCoordinatorChange = (e) => {
    setCoordinator(e.target.value);
    setTask((prev) => ({ ...prev, coordinators: e.target.value ? [e.target.value] : [] }));
  };

  const toggleAccessItem = (item) => {
    setTask((prev) => {
      const current = new Set(prev.accessitems || []);
      if (current.has(item)) current.delete(item);
      else current.add(item);
      return { ...prev, accessitems: Array.from(current) };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!task.taskname || !task.Deadline || !task.coordinators.length) {
        alert("Please fill Task name, Deadline, and Coordinator");
        return;
      }

      const response = await axios.post("http://localhost:5000/todos/Todo-create", task);
      if (response.status === 201) {
        alert("Successfully added Todo!");
        const email = localStorage.getItem("email");
        if (email) {
          try {
            await axios.put("http://localhost:5000/coordinators/update-access", {
              email: email,
              accessitem: task.accessitems,
            });
          } catch (updateErr) {
            console.error("Error updating coordinator access:", updateErr);
            alert("Todo created, but failed to update coordinator access.");
          }
        }

        setMarkedDates((prev) => [
          ...prev,
          {
            date: task.Deadline,
            task: task.taskname,
            coordinator: task.coordinators[0],
            accessitems: task.accessitems,
          },
        ]);

        setTask({ taskname: "", Deadline: "", coordinators: [], accessitems: [] });
        setCoordinator("");
        setDate("");
        setRefresh(!refresh);
      } else {
        alert(response.data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      alert("Error: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <>
      <div className="container bg-light p-3 rounded-3 shadow-sm">
        <Calendar
          onClickDay={handleDayClick}
          tileClassName={tileClassName}
          tileContent={tileContent}
          className="container shadow-sm rounded-4"
        />
      </div>

      <div className="container bg-light p-3 rounded-3 shadow-sm mt-4">
        <div className="container shadow-sm rounded-4 my-3 p-3">
          <form onSubmit={handleSubmit}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <label className="form-label mb-0">Task</label>

              {/* gear dropdown */}
              <div ref={gearRef} style={{ position: "relative" }}>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => setGearOpen((s) => !s)}
                >
                  <i className="bi bi-gear"></i>
                </button>

                {gearOpen && (
                  <div
                    className="shadow-sm rounded-3 p-3"
                    style={{ position: "absolute", right: 0, top: "110%", background: "#fff", zIndex: 50, minWidth: 260 }}
                  >
                    <div style={{ maxHeight: 180, overflowY: "auto" }}>
                      {accessOptions.map((opt) => (
                        <div className="form-check" key={opt}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`ai-${opt}`}
                            checked={task.accessitems?.includes(opt)}
                            onChange={() => toggleAccessItem(opt)}
                          />
                          <label className="form-check-label" htmlFor={`ai-${opt}`}>
                            {opt}
                          </label>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 d-flex justify-content-end">
                      <button type="button" className="btn btn-sm btn-secondary" onClick={() => setGearOpen(false)}>
                        Done
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <input
              className="form-control mb-2"
              name="taskname"
              placeholder="Enter the task name"
              value={task.taskname}
              onChange={handleChange}
            />

            <label className="form-label">Coordinator</label>
            <select className="form-select mb-2" value={coordinator} onChange={handleCoordinatorChange}>
              <option value="">-- Select Coordinator --</option>
              {student.map((c, i) => (
                <option key={i} value={c.email}>
                  {c.name} - {c.branch}
                </option>
              ))}
            </select>

            <label className="form-label">Deadline / Event Date</label>
            <input
              type="date"
              className="form-control mb-3"
              name="Deadline"
              value={task.Deadline}
              onChange={handleChange}
            />

            <div className="mb-3">
              <small className="text-muted">
                Selected access items: {task.accessitems.length ? task.accessitems.join(", ") : "None"}
              </small>
            </div>

            <button className="btn btn-primary w-100" type="submit">
              Add Task
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default SimpleMarkedCalendar;
