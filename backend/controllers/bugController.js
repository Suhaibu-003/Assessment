
const Bug = require("../models/Bug");
const User = require("../models/User");
const mongoose = require("mongoose");
const { canManageBug } = require("../middleware/bugPermissions");

const handleWriteError = (res, error, fallback) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }
  return res.status(500).json({ message: fallback });
};

exports.createBug = async (req, res) => {
  try {
    const { title, description, priority } = req.body || {};

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim()
    ) {
      return res.status(400).json({
        message: "Title and description are required"
      });
    }
    if (priority !== undefined && typeof priority !== "string") {
      return res.status(400).json({ message: "Priority must be a string" });
    }

    const bug = await Bug.create({
      title: title.trim(),
      description: description.trim(),
      priority,
      reportedBy: req.user.id
    });

    res.status(201).json({
      message: "Bug created successfully",
      bug
    });
  } catch (error) {
    return handleWriteError(res, error, "Failed to create bug");
  }
};

exports.getBugs = async (req, res) => {
  try {
    const bugs = await Bug.find()
      .populate("reportedBy", "name email")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(bugs);
  } catch {
    res.status(500).json({
      message: "Failed to fetch bugs"
    });
  }
};

exports.getBugById = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id)
      .populate("reportedBy", "name email")
      .populate("assignedTo", "name email")
      .populate("comments.user", "name");

    if (!bug) {
      return res.status(404).json({ message: "Bug not found" });
    }

    res.status(200).json(bug);
  } catch {
    res.status(500).json({ message: "Failed to fetch bug" });
  }
};

exports.updateBug = async (req, res) => {
  try {
    const body = req.body || {};
    const allowedFields = [
      "title",
      "description",
      "priority",
      "status"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updates[field] = body[field];
      }
    }
    if (!Object.keys(updates).length) {
      return res.status(400).json({ message: "No valid bug fields provided" });
    }
    for (const [field, value] of Object.entries(updates)) {
      if (typeof value !== "string") {
        return res.status(400).json({ message: `${field} must be a string` });
      }
    }

    if (updates.title !== undefined && typeof updates.title === "string") {
      updates.title = updates.title.trim();
    }
    if (updates.description !== undefined && typeof updates.description === "string") {
      updates.description = updates.description.trim();
    }

    const bug = await Bug.findById(req.params.id);

    if (!bug) {
      return res.status(404).json({
        message: "Bug not found"
      });
    }

    if (!canManageBug(bug, req.user)) {
      return res.status(403).json({
        message: "You are not allowed to update this bug"
      });
    }

    Object.assign(bug, updates);
    await bug.save();

    res.status(200).json({
      message: "Bug updated successfully",
      bug
    });
  } catch (error) {
    return handleWriteError(res, error, "Failed to update bug");
  }
};

exports.deleteBug = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);

    if (!bug) {
      return res.status(404).json({
        message: "Bug not found"
      });
    }

    if (!canManageBug(bug, req.user)) {
      return res.status(403).json({
        message: "You are not allowed to delete this bug"
      });
    }

    await bug.deleteOne();

    res.status(200).json({
      message: "Bug deleted successfully"
    });
  } catch {
    res.status(500).json({
      message: "Failed to delete bug"
    });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { message } = req.body || {};

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ message: "Comment is required" });
    }

    const bug = await Bug.findById(req.params.id);

    if (!bug) {
      return res.status(404).json({ message: "Bug not found" });
    }

    bug.comments.push({
      user: req.user.id,
      message: message.trim()
    });

    await bug.save();

    await bug.populate("comments.user", "name");
    res.status(201).json({ message: "Comment added", bug });
  } catch (error) {
    return handleWriteError(res, error, "Failed to add comment");
  }
};

exports.assignBug = async (req, res) => {
  try {
    const { assignedTo } = req.body || {};
    if (assignedTo !== null && typeof assignedTo !== "string") {
      return res.status(400).json({
        message: "assignedTo must be a developer ID or null"
      });
    }

    let developer = null;
    if (assignedTo !== null) {
      if (!mongoose.isObjectIdOrHexString(assignedTo)) {
        return res.status(400).json({ message: "Invalid developer ID" });
      }
      developer = await User.findOne({ _id: assignedTo, role: "Developer" })
        .select("_id name email");
      if (!developer) {
        return res.status(400).json({
          message: "Assignment must reference a registered Developer"
        });
      }
    }

    const bug = await Bug.findById(req.params.id);
    if (!bug) {
      return res.status(404).json({ message: "Bug not found" });
    }

    bug.assignedTo = developer?._id || null;
    await bug.save();
    await bug.populate([
      { path: "reportedBy", select: "name email" },
      { path: "assignedTo", select: "name email" }
    ]);

    res.status(200).json({ message: "Bug assignment updated", bug });
  } catch (error) {
    return handleWriteError(res, error, "Failed to assign bug");
  }
};

exports.getDashboard = async (req, res) => {
  try {
    const [total, statusCounts, recent] = await Promise.all([
      Bug.countDocuments(),
      Bug.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Bug.find()
        .populate("reportedBy", "name")
        .populate("assignedTo", "name")
        .sort({ createdAt: -1 })
        .limit(5)
    ]);

    const byStatus = Object.fromEntries(
      statusCounts.map(({ _id, count }) => [_id, count])
    );

    res.status(200).json({
      total,
      open: byStatus.Open || 0,
      inProgress: byStatus["In Progress"] || 0,
      testing: byStatus.Testing || 0,
      resolved: byStatus.Resolved || 0,
      recent
    });
  } catch {
    res.status(500).json({ message: "Failed to fetch dashboard" });
  }
};