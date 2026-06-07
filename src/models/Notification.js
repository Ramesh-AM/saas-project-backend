const mongoose = require("mongoose");

const notificationSchema =
new mongoose.Schema(
{
  workspace:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Workspace"
  },

  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  title:{
    type:String,
    required:true
  },

  message:{
    type:String,
    required:true
  },

  isRead:{
    type:Boolean,
    default:false
  }
},
{
  timestamps:true
});

module.exports =
mongoose.model(
  "Notification",
  notificationSchema
);