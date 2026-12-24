const mongoose = require("mongoose");
const Complaint = require("../models/Complaint");

const ALLOWED_STATUSES = ["Pending", "In Progress", "Resolved"];
const UPDATABLE_FIELDS = [
  "studentName",
  "rollNumber",
  "email",
  "category",
  "location",
  "description",
  "status",
];

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// POST /api/complaints
const createComplaint = async (req, res) => {
  try {
    const { studentName, rollNumber, email, category, location, description } =
      req.body || {};

    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: "Pending",
    });

    return res.status(201).json(complaint);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Failed to create complaint" });
  }
};

// GET /api/complaints
const getComplaints = async (req, res) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};

    if (typeof rollNumber === "string" && rollNumber.trim()) {
      filter.rollNumber = {
        $regex: escapeRegex(rollNumber.trim()),
        $options: "i",
      };
    }
    if (typeof category === "string" && category.trim()) {
      filter.category = category.trim();
    }
    if (typeof status === "string" && status.trim()) {
      filter.status = status.trim();
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(complaints);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch complaints" });
  }
};

// GET /api/complaints/:id
const getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    return res.status(200).json(complaint);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }
    return res
      .status(500)
      .json({ message: "Failed to fetch complaint details" });
  }
};

// PUT /api/complaints/:id
const updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }

    const body = req.body || {};
    const updates = {};
    for (const field of UPDATABLE_FIELDS) {
      if (body[field] !== undefined) {
        updates[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ message: "No valid fields provided for update" });
    }

    if (
      updates.status !== undefined &&
      !ALLOWED_STATUSES.includes(updates.status)
    ) {
      return res.status(400).json({
        message: "Status must be Pending, In Progress, or Resolved",
      });
    }

    const complaint = await Complaint.findByIdAndUpdate(id, updates, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    return res.status(200).json(complaint);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Failed to update complaint" });
  }
};

// DELETE /api/complaints/:id
const deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }

    const complaint = await Complaint.findByIdAndDelete(id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    return res
      .status(200)
      .json({ message: "Complaint deleted successfully", id: complaint._id });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid complaint ID" });
    }
    return res.status(500).json({ message: "Failed to delete complaint" });
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
};
