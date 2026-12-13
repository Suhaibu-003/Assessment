const test = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const protect = require("../middleware/authMiddleware");

const secret = "local-test-secret-with-at-least-32-characters";

const invokeProtect = async (token) => {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
  let nextCalled = false;
  await protect(
    { headers: { authorization: `Bearer ${token}` } },
    res,
    () => {
      nextCalled = true;
    }
  );
  return { res, nextCalled };
};

test("rejects malformed tokens", async () => {
  const previousSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = secret;
  try {
    const { res, nextCalled } = await invokeProtect("not-a-jwt");
    assert.equal(res.statusCode, 401);
    assert.equal(nextCalled, false);
  } finally {
    if (previousSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previousSecret;
  }
});

test("rejects expired tokens", async () => {
  const previousSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = secret;
  try {
    const token = jwt.sign(
      { id: "507f1f77bcf86cd799439011" },
      secret,
      { expiresIn: -1 }
    );
    const { res, nextCalled } = await invokeProtect(token);
    assert.equal(res.statusCode, 401);
    assert.equal(nextCalled, false);
  } finally {
    if (previousSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previousSecret;
  }
});

test("rejects tokens with malformed user IDs", async () => {
  const previousSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = secret;
  try {
    const token = jwt.sign({ id: "not-an-object-id" }, secret, { expiresIn: "1m" });
    const { res, nextCalled } = await invokeProtect(token);
    assert.equal(res.statusCode, 401);
    assert.equal(nextCalled, false);
  } finally {
    if (previousSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previousSecret;
  }
});

test("rejects tokens for deleted users", async () => {
  const previousSecret = process.env.JWT_SECRET;
  const findById = User.findById;
  process.env.JWT_SECRET = secret;
  User.findById = () => ({ select: async () => null });
  try {
    const token = jwt.sign(
      { id: "507f1f77bcf86cd799439011" },
      secret,
      { expiresIn: "1m" }
    );
    const { res, nextCalled } = await invokeProtect(token);
    assert.equal(res.statusCode, 401);
    assert.equal(nextCalled, false);
  } finally {
    User.findById = findById;
    if (previousSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previousSecret;
  }
});
