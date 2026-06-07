const Task =
require("../models/Task");

const Project =
require("../models/Project");

const User =
require("../models/User");

const WorkspaceMember =
require("../models/WorkspaceMember");

const {
 getIO
} = require(
 "../socket/socketServer"
);

getIO().emit(
 "taskUpdated",
 task
);

const validateWorkspaceAccess =
async (workspaceId, userId) => {

  const member =
    await WorkspaceMember.findOne({
      workspace: workspaceId,
      user: userId
    });

  return member;
};

exports.createTask =
async (req, res) => {

  try {

    const {
      workspaceId,
      projectId,
      title,
      description,
      priority,
      dueDate
    } = req.body;

    const member =
      await validateWorkspaceAccess(
        workspaceId,
        req.user._id
      );

    if (
      !member ||
      !["Admin","Manager"]
      .includes(member.role)
    ) {
      return res.status(403).json({
        success:false,
        message:"Access denied"
      });
    }

    const task =
      await Task.create({
        workspace: workspaceId,
        project: projectId,
        title,
        description,
        priority,
        dueDate,
        createdBy: req.user._id
      });

    res.status(201).json({
      success:true,
      task
    });

  } catch(error) {

    res.status(500).json({
      success:false,
      message:error.message
    });

  }
};

exports.getTasks =
async (req,res) => {

  try {

    const {
      workspaceId,
      projectId,
      page = 1,
      limit = 10,
      search = "",
      status,
      priority
    } = req.query;

    const member =
      await validateWorkspaceAccess(
        workspaceId,
        req.user._id
      );

    if (!member) {
      return res.status(403).json({
        success:false,
        message:"Access denied"
      });
    }

    const query = {
      workspace: workspaceId,
      deleted:false
    };

    if (projectId)
      query.project = projectId;

    if (status)
      query.status = status;

    if (priority)
      query.priority = priority;

    if (search) {
      query.title = {
        $regex: search,
        $options: "i"
      };
    }

    const tasks =
      await Task.find(query)
      .populate(
        "assignedTo",
        "name email"
      )
      .populate(
        "project",
        "name"
      )
      .skip(
        (page-1)*limit
      )
      .limit(Number(limit))
      .sort("-createdAt");

    const total =
      await Task.countDocuments(query);

    res.json({
      success:true,
      total,
      tasks
    });

  } catch(error) {

    res.status(500).json({
      success:false,
      message:error.message
    });

  }
};

exports.assignTask =
async (req,res) => {

  try {

    const task =
      await Task.findById(
        req.params.id
      );

    if (!task) {
      return res.status(404).json({
        success:false,
        message:"Task not found"
      });
    }

    const member =
      await validateWorkspaceAccess(
        task.workspace,
        req.user._id
      );

    if (
      !["Admin","Manager"]
      .includes(member.role)
    ) {
      return res.status(403).json({
        success:false,
        message:"Access denied"
      });
    }

    task.assignedTo =
      req.body.userId;

    await task.save();

    res.json({
      success:true,
      message:
      "Task assigned",
      task
    });

  } catch(error) {

    res.status(500).json({
      success:false,
      message:error.message
    });

  }
};

exports.updateStatus =
async (req,res) => {

  try {

    const task =
      await Task.findById(
        req.params.id
      );

    if (!task) {
      return res.status(404).json({
        success:false
      });
    }

    const member =
      await validateWorkspaceAccess(
        task.workspace,
        req.user._id
      );

    const allowed =
      String(task.assignedTo) ===
      String(req.user._id)
      ||
      ["Admin","Manager"]
      .includes(member.role);

    if (!allowed) {
      return res.status(403).json({
        success:false,
        message:"Access denied"
      });
    }

    task.status =
      req.body.status;

    await task.save();

    res.json({
      success:true,
      task
    });

  } catch(error) {

    res.status(500).json({
      success:false,
      message:error.message
    });

  }
};

exports.updateTask =
async (req,res) => {

  try {

    const task =
      await Task.findById(
        req.params.id
      );

    if (!task) {
      return res.status(404).json({
        success:false
      });
    }

    task.title =
      req.body.title ??
      task.title;

    task.description =
      req.body.description ??
      task.description;

    task.priority =
      req.body.priority ??
      task.priority;

    task.dueDate =
      req.body.dueDate ??
      task.dueDate;

    await task.save();

    res.json({
      success:true,
      task
    });

  } catch(error) {

    res.status(500).json({
      success:false,
      message:error.message
    });

  }
};

exports.deleteTask =
async (req,res) => {

  try {

    const task =
      await Task.findById(
        req.params.id
      );

    if (!task) {
      return res.status(404).json({
        success:false
      });
    }

    task.deleted = true;

    await task.save();

    res.json({
      success:true,
      message:"Task deleted"
    });

  } catch(error) {

    res.status(500).json({
      success:false,
      message:error.message
    });

  }
};

exports.taskStats =
async (req,res) => {

  try {

    const workspaceId =
      req.params.workspaceId;

    const totalTasks =
      await Task.countDocuments({
        workspace: workspaceId,
        deleted:false
      });

    const completedTasks =
      await Task.countDocuments({
        workspace: workspaceId,
        status:"Done",
        deleted:false
      });

    const pendingTasks =
      await Task.countDocuments({
        workspace: workspaceId,
        status:{
          $ne:"Done"
        },
        deleted:false
      });

    const inProgress =
      await Task.countDocuments({
        workspace: workspaceId,
        status:"In Progress",
        deleted:false
      });

    res.json({
      success:true,
      stats:{
        totalTasks,
        completedTasks,
        pendingTasks,
        inProgress
      }
    });

  } catch(error) {

    res.status(500).json({
      success:false,
      message:error.message
    });

  }
};