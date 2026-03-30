const express = require("express");
const router = express.Router();
const books = require("../books");

// Task 2: GET /books — getAllBooks
router.get("/", (req, res) => {
  return res.status(200).json(books);
});

// Task 3: GET /books/isbn/:isbn — getbooksbyISBN
router.get("/isbn/:isbn", (req, res) => {
  const { isbn } = req.params;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: `No book found with ISBN: ${isbn}` });
  }

  return res.status(200).json(book);
});

// Task 4: GET /books/author/:author — getbooksbyauthor
router.get("/author/:author", (req, res) => {
  const { author } = req.params;
  const result = Object.values(books).filter(
    (b) => b.author.toLowerCase() === author.toLowerCase()
  );

  if (result.length === 0) {
    return res.status(404).json({ message: `No books found for author: ${author}` });
  }

  return res.status(200).json(result);
});

// Task 5: GET /books/title/:title — getbooksbytitle
router.get("/title/:title", (req, res) => {
  const { title } = req.params;
  const result = Object.values(books).filter((b) =>
    b.title.toLowerCase().includes(title.toLowerCase())
  );

  if (result.length === 0) {
    return res.status(404).json({ message: `No books found with title: ${title}` });
  }

  return res.status(200).json(result);
});

// Task 6: GET /books/review/:isbn — getbookreview
router.get("/review/:isbn", (req, res) => {
  const { isbn } = req.params;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: `No book found with ISBN: ${isbn}` });
  }

  return res.status(200).json(book.reviews);
});

module.exports = router;
