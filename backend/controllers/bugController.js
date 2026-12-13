
const Bug = require("../models/Bug");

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
      message: "Failed to create bug",
      error: error.message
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
      message: "Failed to fetch bugs",
      error: error.message
    });
  }
};

// Get single bug
exports.getBugById = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id)
      .populate("reportedBy", "name email")
      .populate("assignedTo", "name email");

    if (!bug) {
      return res.status(404).json({
        message: "Bug not found"
      });
    }

    res.status(200).json(bug);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bug",
      error: error.message
    });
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

    const bug = await Bug.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!bug) {
      return res.status(404).json({
        message: "Bug not found"
      });
    }

    res.status(200).json({
      message: "Bug updated successfully",
      bug
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update bug",
      error: error.message
    });
  }
};

// Delete bug
exports.deleteBug = async (req, res) => {
  try {
    const bug = await Bug.findByIdAndDelete(req.params.id);

    if (!bug) {
      return res.status(404).json({
        message: "Bug not found"
      });
    }

    res.status(200).json({
      message: "Bug deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete bug",
      error: error.message
    });
  }
};
