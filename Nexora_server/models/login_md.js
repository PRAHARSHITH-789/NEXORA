const mongoose = require("mongoose");

// Define schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
   default:"normal_login"
  },
  email: {
    type: String,
    required: true,
    unique: true, // email should be unique
  },
  password: {
    type: String,
   default:"google_login",
  },
  profile: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create and export model
const User = mongoose.model("Logins", userSchema);
module.exports = User;
