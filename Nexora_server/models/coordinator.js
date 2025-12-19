const mongoose= require('mongoose');
const coordSchema=new mongoose.Schema({
    name:{
    type:String,
    required:true
    },
id:{
    type:String,
    required:true,
},
branch:{
    type:String,
    required:true,
},
year:{
    type:String,
    required:true,
},
task:{
    type:Boolean,
    default:false
},
phone:{
    type:String,
    required:true

},
taskassigned:{
    type:[String],
    required:true,
    default:[""],

},
email:{
type:String,
required:true
},
accessitem:{
    type:[String],
    required:true
},
photo:{
    type:String,
    require:true,
    default:"",

},
resume:{
     type:String,
    require:true,
    default:"",

},
Domain:{
type:String,
require:true,
default:"",
}
});
const coord=mongoose.model("coordinators",coordSchema);

module.exports=coord;