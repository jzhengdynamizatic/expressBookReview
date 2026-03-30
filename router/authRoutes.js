const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const users = require("../users");
const { JWT_SECRET } = require("../middleware/auth");

// Task 7: POST /auth/register — register
router.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  if (users[username]) {
    return res.status(409).json({ message: `User '${username}' already exists` });
  }

  users[username] = { username, password };

  return res.status(201).json({
    message: `User '${username}' registered successfully`
  });
});

// Task 8: POST /auth/login — login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const user = users[username];

  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: "1h" });

  return res.status(200).json({
    message: `User '${username}' logged in successfully`,
    token
  });
});

module.exports = router;
