const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true },
    hrName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    status: {
      called: { type: Boolean, default: false },
      mailed: { type: Boolean, default: false },
    },
    website:{
        type:String,
    
    },
    response: { type: String, default: "No response yet" },
    lastContact: { type: String ,
      default:Date.now()
    },

  },
  { timestamps: true }
);

const Company = mongoose.model("Company", companySchema);

module.exports = Company;
