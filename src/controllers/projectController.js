const Project =
require("../models/Project");

const WorkspaceMember =
require("../models/WorkspaceMember");

exports.createProject =
async (req, res) => {
  try {

    const member =
      await WorkspaceMember.findOne({
        workspace:
          req.body.workspaceId,
        user: req.user._id
      });

    if (
      !["Admin", "Manager"].includes(
        member.role
      )
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized"
      });
    }

    const project =
      await Project.create({
        workspace:
          req.body.workspaceId,
        name: req.body.name,
        description:
          req.body.description,
        status:
          req.body.status ||
          "Planning",
        createdBy:
          req.user._id
      });

    res.status(201).json({
      success: true,
      project
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.getProjects =
async (req, res) => {

  try {

    const {
      workspaceId,
      page = 1,
      limit = 10,
      search = "",
      sort = "-createdAt"
    } = req.query;

    const query = {
      workspace: workspaceId,
      deleted: false
    };

    if (search) {
      query.name = {
        $regex: search,
        $options: "i"
      };
    }

    const projects =
      await Project.find(query)
        .sort(sort)
        .skip(
          (page - 1) * limit
        )
        .limit(Number(limit));

    const total =
      await Project.countDocuments(
        query
      );

    res.json({
      success: true,
      total,
      page: Number(page),
      projects
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.getProject =
async (req, res) => {

  try {

    const project =
      await Project.findOne({
        _id: req.params.id,
        deleted: false
      });

    if (!project) {
      return res.status(404).json({
        success: false,
        message:
          "Project not found"
      });
    }

    res.json({
      success: true,
      project
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.updateProject =
async (req, res) => {

  try {

    const project =
      await Project.findById(
        req.params.id
      );

    if (!project) {
      return res.status(404).json({
        success: false,
        message:
          "Project not found"
      });
    }

    project.name =
      req.body.name ||
      project.name;

    project.description =
      req.body.description ||
      project.description;

    project.status =
      req.body.status ||
      project.status;

    await project.save();

    res.json({
      success: true,
      project
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.deleteProject =
async (req, res) => {

  try {

    const project =
      await Project.findById(
        req.params.id
      );

    if (!project) {
      return res.status(404).json({
        success: false,
        message:
          "Project not found"
      });
    }

    project.deleted = true;

    await project.save();

    res.json({
      success: true,
      message:
        "Project archived"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.projectStats =
async (req, res) => {

  try {

    const workspaceId =
      req.params.workspaceId;

    const totalProjects =
      await Project.countDocuments({
        workspace: workspaceId,
        deleted: false
      });

    const activeProjects =
      await Project.countDocuments({
        workspace: workspaceId,
        status: "Active",
        deleted: false
      });

    const completedProjects =
      await Project.countDocuments({
        workspace: workspaceId,
        status: "Completed",
        deleted: false
      });

    res.json({
      success: true,
      stats: {
        totalProjects,
        activeProjects,
        completedProjects
      }
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};