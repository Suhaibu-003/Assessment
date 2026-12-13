const canManageBug = (bug, user) =>
  user.role === "Admin" ||
  (bug.reportedBy && bug.reportedBy.toString() === user.id);

module.exports = { canManageBug };
