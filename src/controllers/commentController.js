const Comment =
require("../models/Comment");

const Task =
require("../models/Task");

const logActivity =
require("../utils/activityLogger");

exports.addComment =
async (req,res)=>{

try{

 const task =
 await Task.findById(
  req.params.taskId
 );

 if(!task){
   return res.status(404).json({
     success:false,
     message:"Task not found"
   });
 }

 const comment =
 await Comment.create({

   workspace:
   task.workspace,

   task:task._id,

   user:req.user._id,

   message:req.body.message

 });

 await logActivity(
   task.workspace,
   req.user._id,
   "Comment Added",
   "COMMENT",
   comment._id
 );

 res.status(201).json({
   success:true,
   comment
 });

}catch(error){

 res.status(500).json({
  success:false,
  message:error.message
 });

}
};

exports.getComments =
async (req,res)=>{

try{

 const comments =
 await Comment.find({
   task:req.params.taskId
 })
 .populate(
   "user",
   "name email"
 )
 .sort("-createdAt");

 res.json({
   success:true,
   comments
 });

}catch(error){

 res.status(500).json({
  success:false,
  message:error.message
 });

}
};