const express=require('express');
const app=express();
const mongoose =require('mongoose');
const login =require("./routes/login_bk")
const cors=require('cors');
const Todo=require("./routes/Todo")
const coord=require("./routes/coordinators")
const companyRoutes = require("./routes/connect");

app.use(cors());
app.use(express.json());

app.use("/",login);
app.use("/todos",Todo);
app.use("/coordinators",coord);
app.use("/companies", companyRoutes);



mongoose.connect("mongodb://localhost:27017/Nexora",{

}
).then(()=>{console.log("database connected")}).catch((err)=>{
    console.log(err);
}
);

app.listen(5000,()=>{
    console.log("server is running ");
})