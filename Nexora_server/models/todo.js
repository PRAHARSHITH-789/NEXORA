const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    taskname: {
      type: String,
      required: true,
      unique: true,
    },
    Deadline: {
      type: String,
      required: true,
    },
    coordinators: {
      type: [String], // array of strings
      required: true,
    },
    accessitems: {
      type: [String],
      default: ["ALL"],
    },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

const Todo = mongoose.model("Todo", todoSchema); // ✅ removed extra 'new'

module.exports = Todo;
