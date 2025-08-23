const LeaveApplication = require("../Models/LeaveRequest");

// Apply Leave
exports.applyLeave = async (req, res) => {
  try {
    const { leaveType, fromDate, toDate, reason } = req.body;

    const leave = new LeaveApplication({
      user: req.user,
      leaveType,
      fromDate,
      toDate,
      reason
    });

    await leave.save();
    res.status(201).json({ success: true, message: "Leave applied successfully", leave });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get logged-in user’s leaves
exports.getMyLeaves = async (req, res) => {
  try {
    const leaves = await LeaveApplication.find({ user: req.user }).sort({ createdAt: -1 });
    res.json(leaves);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: Get all leaves
exports.getAllLeaves = async (req, res) => {
  try {
    const leaves = await LeaveApplication.find().populate("user", "name email");
    res.json(leaves);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: Approve/Reject Leave
exports.updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const leave = await LeaveApplication.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json({ success: true, message: "Leave updated", leave });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
