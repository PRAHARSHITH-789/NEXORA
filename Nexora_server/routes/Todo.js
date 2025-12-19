const express = require("express");
const router = express.Router();
const Todo = require("../models/todo");
const completed = require("../models/todo_completed");

// ✅ Create Todo
router.post("/Todo-create", async (req, res) => {
  const { taskname, Deadline, coordinators, accessitems } = req.body;

  try {
    const task = new Todo({ taskname, Deadline, coordinators, accessitems });
    await task.save();

    res.status(201).json({
      message: "Successfully created",
      data: task,
    });
  } catch (err) {
    console.error("Error creating Todo:", err);
    res.status(500).json({
      message: "Error creating Todo",
      error: err.message,
    });
  }
});

// ✅ Get Todos for a coordinator
router.get("/Todo-get", async (req, res) => {
  try {
    const { email } = req.query;
    const data = await Todo.find({ coordinators: email });
    res.status(200).json({ success: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});
router.get("/Todo-complete", async (req, res) => {
  try {
    const { email } = req.query;
    const data = await completed.find({ coordinators: email });
    res.status(200).json({ success: true, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Mark Todo as complete
router.post("/Todo-create", async (req, res) => {
  const { taskname, Deadline, coordinators, accessitems } = req.body;

  try {
    const task = new Todo({ taskname, Deadline, coordinators, accessitems });
    await task.save();

    res.status(201).json({
      message: "Successfully created",
      data: task,
    });
  } catch (err) {
    console.error("Error creating Todo:", err);
    res.status(500).json({
      message: "Error creating Todo",
      error: err.message,
    });
  }
});

module.exports = router;
