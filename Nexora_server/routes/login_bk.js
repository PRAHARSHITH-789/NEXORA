const express=require('express');
const User = require('../models/login_md');  // use forward slash

const router=express.Router();


router.post("/login",async(req,res)=>{

try {
    const { name, email, password, profile } = req.body;
if(password=="google_login"){
    const userExists = await User.findOne({ email });
    if (userExists){
        console.log("User already exists");
        return res.status(200).json({ message: "User already exists" });
    
}

else{
    const user = new User({ name, email, password, profile });
    await user.save();
console.log("created succesfully");
    res.status(201).json({ message: "User created successfully", user });}
 }else{
const userExists = await User.findOne({ email });
if (!userExists) return res.status(400).json({ message: "User Not found" });
else {
    if(userExists.password==password){
        res.status(201).json({ message: "login successfully" });
    }
    else{
        res.status(403).json({message:"Wrong Password"});
    }
}

 }
} catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }





})

module.exports=router;