const Notification =
require("../models/Notification");

exports.getNotifications =
async (req,res)=>{

try{

 const notifications =
 await Notification.find({
   user:req.user._id
 })
 .sort("-createdAt");

 res.json({
   success:true,
   notifications
 });

}catch(error){

 res.status(500).json({
   success:false,
   message:error.message
 });

}
};