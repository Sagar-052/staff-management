const express = require("express");
const { applyLeave, getMyLeaves, getAllLeaves, updateLeaveStatus } = require("../controllers/leaveRequestController");
const { auth, adminOnly } = require("../Middleware/authenticationMiddleware");

const router = express.Router();

router.post("/apply", auth, applyLeave);
router.get("/my-leaves", auth, getMyLeaves);

// Admin endpoints
router.get("/all", auth, adminOnly, getAllLeaves);
router.put("/:id/status", auth, adminOnly, updateLeaveStatus);

module.exports = router;
