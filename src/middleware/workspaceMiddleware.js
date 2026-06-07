const WorkspaceMember =
  require("../models/WorkspaceMember");

module.exports =
  async (req, res, next) => {
    try {
      const workspaceId =
        req.params.workspaceId ||
        req.body.workspaceId;

      const member =
        await WorkspaceMember.findOne(
          {
            workspace: workspaceId,
            user: req.user._id
          }
        );

      if (!member) {
        return res.status(403).json({
          success: false,
          message:
            "Workspace access denied"
        });
      }

      req.workspaceRole =
        member.role;

      next();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };