const mongoose = require("mongoose");

const activitySchema =
new mongoose.Schema(
{
  workspace:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Workspace",
    required:true
  },

  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },

  action:{
    type:String,
    required:true
  },

  entityType:{
    type:String,
    enum:[
      "PROJECT",
      "TASK",
      "COMMENT",
      "WORKSPACE"
    ]
  },

  entityId:{
    type:mongoose.Schema.Types.ObjectId
  }
},
{
  timestamps:true
});

module.exports =
mongoose.model(
  "Activity",
  activitySchema
);