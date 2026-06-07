const express =
require("express");

const auth =
require("../middleware/authMiddleware");

const workspaceAccess =
require(
  "../middleware/workspaceMiddleware"
);

const {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
  projectStats
} = require(
  "../controllers/projectController"
);

const router =
express.Router();

router.post(
  "/",
  auth,
  createProject
);

router.get(
  "/",
  auth,
  getProjects
);

router.get(
  "/stats/:workspaceId",
  auth,
  workspaceAccess,
  projectStats
);

router.get(
  "/:id",
  auth,
  getProject
);

router.put(
  "/:id",
  auth,
  updateProject
);

router.delete(
  "/:id",
  auth,
  deleteProject
);

module.exports = router;