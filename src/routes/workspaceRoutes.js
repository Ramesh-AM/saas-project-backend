const express =
  require("express");

const auth =
  require("../middleware/authMiddleware");

const workspaceAccess =
  require("../middleware/workspaceMiddleware");

const {
  createWorkspace,
  getMyWorkspaces,
  getWorkspace,
  addMember,
  getMembers
} = require(
  "../controllers/workspaceController"
);

const router =
  express.Router();

router.post(
  "/",
  auth,
  createWorkspace
);

router.get(
  "/",
  auth,
  getMyWorkspaces
);

router.get(
  "/:id",
  auth,
  getWorkspace
);

router.post(
  "/:workspaceId/members",
  auth,
  workspaceAccess,
  addMember
);

router.get(
  "/:workspaceId/members",
  auth,
  workspaceAccess,
  getMembers
);

module.exports = router;