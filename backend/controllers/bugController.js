
const Bug = require("../models/Bug");

const canManageBug = (bug, user) =>
  user.role === "Admin" ||
  (bug.reportedBy && bug.reportedBy.toString() === user.id);

// Create a bug
exports.createBug = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required"
      });
    }

    const bug = await Bug.create({
      title,
      description,
      priority,
      reportedBy: req.user.id
    });

    res.status(201).json({
      message: "Bug created successfully",
      bug
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create bug"
    });
  }
};

// Get all bugs
exports.getBugs = async (req, res) => {
  try {
    const bugs = await Bug.find()
      .populate("reportedBy", "name email")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(bugs);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bugs"
    });
  }
};

// Get single bug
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
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bug" });
  }
};

// Update bug
exports.updateBug = async (req, res) => {
  try {
    const allowedFields = [
      "title",
      "description",
      "priority",
      "status"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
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
    res.status(500).json({
      message: "Failed to update bug"
    });
  }
};

// Delete bug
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
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete bug"
    });
  }
};
// Add comment
exports.addComment = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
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

    res.status(201).json({ message: "Comment added", bug });
  } catch (error) {
    res.status(500).json({ message: "Failed to add comment" });
  }
};