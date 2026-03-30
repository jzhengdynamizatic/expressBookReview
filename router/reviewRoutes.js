const express = require("express");
const router = express.Router();
const books = require("../books");
const { authenticateToken } = require("../middleware/auth");

// Task 9: PUT /reviews/:isbn — reviewadded (add or modify)
router.put("/:isbn", authenticateToken, (req, res) => {
  const { isbn } = req.params;
  const { review } = req.query;
  const username = req.user.username;

  if (!books[isbn]) {
    return res.status(404).json({ message: `No book found with ISBN: ${isbn}` });
  }

  if (!review) {
    return res.status(400).json({ message: "Review text is required as query param ?review=" });
  }

  books[isbn].reviews[username] = review;

  return res.status(200).json({
    message: `Review added/updated for ISBN ${isbn} by ${username}`,
    reviews: books[isbn].reviews
  });
});

// Task 10: DELETE /reviews/:isbn — deletereview
router.delete("/:isbn", authenticateToken, (req, res) => {
  const { isbn } = req.params;
  const username = req.user.username;

  if (!books[isbn]) {
    return res.status(404).json({ message: `No book found with ISBN: ${isbn}` });
  }

  if (!books[isbn].reviews[username]) {
    return res.status(404).json({
      message: `No review found for user '${username}' on ISBN ${isbn}`
    });
  }

  delete books[isbn].reviews[username];

  return res.status(200).json({
    message: `Review by '${username}' for ISBN ${isbn} deleted successfully`
  });
});

module.exports = router;
