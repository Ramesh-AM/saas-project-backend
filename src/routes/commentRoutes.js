const express =
require("express");

const auth =
require("../middleware/authMiddleware");

const {
 addComment,
 getComments
} = require(
 "../controllers/commentController"
);

const router =
express.Router();

router.post(
 "/:taskId",
 auth,
 addComment
);

router.get(
 "/:taskId",
 auth,
 getComments
);

module.exports = router;