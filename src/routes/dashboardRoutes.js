const express =
require("express");

const auth =
require("../middleware/authMiddleware");

const {
 workspaceOverview,
 recentActivities,
 userProductivity
} = require(
 "../controllers/dashboardController"
);

const router =
express.Router();

router.get(
 "/overview/:workspaceId",
 auth,
 workspaceOverview
);

router.get(
 "/activities/:workspaceId",
 auth,
 recentActivities
);

router.get(
 "/productivity/:userId",
 auth,
 userProductivity
);

module.exports = router;