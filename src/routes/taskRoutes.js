const express =
require("express");

const auth =
require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  assignTask,
  updateStatus,
  updateTask,
  deleteTask,
  taskStats
} = require(
  "../controllers/taskController"
);

const router =
express.Router();

router.post(
  "/",
  auth,
  createTask
);

router.get(
  "/",
  auth,
  getTasks
);

router.put(
  "/:id/assign",
  auth,
  assignTask
);

router.put(
  "/:id/status",
  auth,
  updateStatus
);

router.put(
  "/:id",
  auth,
  updateTask
);

router.delete(
  "/:id",
  auth,
  deleteTask
);

router.get(
  "/stats/:workspaceId",
  auth,
  taskStats
);

module.exports = router;