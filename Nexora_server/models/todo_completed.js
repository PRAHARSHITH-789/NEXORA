const mongoose = require("mongoose")

const todo_Com_Schema = new mongoose.Schema(
  {


    taskname: {
      type: String,
      required: true,
      unique: true,
    },
   DateofComplete: {
  type: Date,
  default: Date.now,
},

    coordinators: {
      type: [String], // array of strings
      required: true,
    },
  
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

const completed = mongoose.model("Todo_complted", todo_Com_Schema); // ✅ removed extra 'new'

module.exports = completed;
