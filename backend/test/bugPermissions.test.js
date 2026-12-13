const test = require("node:test");
const assert = require("node:assert/strict");
const { canManageBug } = require("../middleware/bugPermissions");

const bug = { reportedBy: "reporter-id" };

test("Admin can manage any bug", () => {
  assert.equal(canManageBug(bug, { id: "different-id", role: "Admin" }), true);
});

test("Reporter can manage a bug they reported", () => {
  assert.equal(canManageBug(bug, { id: "reporter-id", role: "Reporter" }), true);
});

test("Developer can manage a bug they reported", () => {
  assert.equal(canManageBug(bug, { id: "reporter-id", role: "Developer" }), true);
});

test("non-owner developers and reporters cannot manage another user's bug", () => {
  assert.equal(canManageBug(bug, { id: "different-id", role: "Developer" }), false);
  assert.equal(canManageBug(bug, { id: "different-id", role: "Reporter" }), false);
});
