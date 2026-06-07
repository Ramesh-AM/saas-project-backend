const Project =
require("../models/Project");

const Task =
require("../models/Task");

const Activity =
require("../models/Activity");

const WorkspaceMember =
require("../models/WorkspaceMember");

exports.workspaceOverview =
async (req,res)=>{

try{

const workspaceId =
req.params.workspaceId;

const totalProjects =
await Project.countDocuments({
 workspace:workspaceId,
 deleted:false
});

const totalTasks =
await Task.countDocuments({
 workspace:workspaceId,
 deleted:false
});

const completedTasks =
await Task.countDocuments({
 workspace:workspaceId,
 status:"Done",
 deleted:false
});

const totalMembers =
await WorkspaceMember.countDocuments({
 workspace:workspaceId
});

res.json({
 success:true,
 overview:{
   totalProjects,
   totalTasks,
   completedTasks,
   totalMembers
 }
});

}catch(error){

res.status(500).json({
 success:false,
 message:error.message
});

}
};

exports.recentActivities =
async (req,res)=>{

try{

const activities =
await Activity.find({
 workspace:req.params.workspaceId
})
.populate(
 "user",
 "name"
)
.sort("-createdAt")
.limit(20);

res.json({
 success:true,
 activities
});

}catch(error){

res.status(500).json({
 success:false,
 message:error.message
});

}
};

exports.userProductivity =
async (req,res)=>{

try{

const userId =
req.params.userId;

const completedTasks =
await Task.countDocuments({
 assignedTo:userId,
 status:"Done"
});

const activeTasks =
await Task.countDocuments({
 assignedTo:userId,
 status:{
   $ne:"Done"
 }
});

res.json({
 success:true,
 stats:{
   completedTasks,
   activeTasks
 }
});

}catch(error){

res.status(500).json({
 success:false,
 message:error.message
});

}
};

