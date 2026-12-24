const Complaint = require("../models/Complaint");

// GET /api/dashboard
const getDashboardStats = async (req, res) => {
  try {
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: "Pending" }),
      Complaint.countDocuments({ status: "In Progress" }),
      Complaint.countDocuments({ status: "Resolved" }),
    ]);

    return res.status(200).json({
      total,
      pending,
      inProgress,
      resolved,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to load dashboard statistics" });
  }
};

module.exports = { getDashboardStats };
