const axios = require("axios");

const BASE_URL = "http://localhost:3000";

// ── Task 11: Get all books using Promise callbacks ────────────────────────────
const getAllBooksPromise = () => {
  console.log("\n=== Task 11.1: Get All Books (Promise) ===");
  axios.get(`${BASE_URL}/books`)
    .then((response) => {
      console.log("All books retrieved successfully:");
      console.log(JSON.stringify(response.data, null, 2));
    })
    .catch((error) => {
      console.error("Error getting all books:", error.message);
    });
};

// ── Task 11: Get book by ISBN using Promise callbacks ─────────────────────────
const getBookByISBNPromise = (isbn) => {
  console.log(`\n=== Task 11.2: Get Book by ISBN: ${isbn} (Promise) ===`);
  axios.get(`${BASE_URL}/books/isbn/${isbn}`)
    .then((response) => {
      console.log("Book retrieved successfully:");
      console.log(JSON.stringify(response.data, null, 2));
    })
    .catch((error) => {
      console.error(`Error getting book by ISBN ${isbn}:`, error.message);
    });
};

// ── Task 11: Get books by author using Promise callbacks ──────────────────────
const getBooksByAuthorPromise = (author) => {
  console.log(`\n=== Task 11.3: Get Books by Author: ${author} (Promise) ===`);
  axios.get(`${BASE_URL}/books/author/${encodeURIComponent(author)}`)
    .then((response) => {
      console.log("Books by author retrieved successfully:");
      console.log(JSON.stringify(response.data, null, 2));
    })
    .catch((error) => {
      console.error(`Error getting books by author ${author}:`, error.message);
    });
};

// ── Task 11: Get books by title using Promise callbacks ───────────────────────
const getBooksByTitlePromise = (title) => {
  console.log(`\n=== Task 11.4: Get Books by Title: ${title} (Promise) ===`);
  axios.get(`${BASE_URL}/books/title/${encodeURIComponent(title)}`)
    .then((response) => {
      console.log("Books by title retrieved successfully:");
      console.log(JSON.stringify(response.data, null, 2));
    })
    .catch((error) => {
      console.error(`Error getting books by title ${title}:`, error.message);
    });
};

// ── Task 11: Get all books using async/await ──────────────────────────────────
const getAllBooks = async () => {
  console.log("\n=== Task 11.5: Get All Books (async/await) ===");
  try {
    const response = await axios.get(`${BASE_URL}/books`);
    console.log("All books retrieved successfully:");
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error("Error getting all books:", error.message);
  }
};

// ── Task 11: Get book by ISBN using async/await ───────────────────────────────
const getBookByISBN = async (isbn) => {
  console.log(`\n=== Task 11.6: Get Book by ISBN: ${isbn} (async/await) ===`);
  try {
    const response = await axios.get(`${BASE_URL}/books/isbn/${isbn}`);
    console.log("Book retrieved successfully:");
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error(`Error getting book by ISBN ${isbn}:`, error.message);
  }
};

// ── Task 11: Get books by author using async/await ────────────────────────────
const getBooksByAuthor = async (author) => {
  console.log(`\n=== Task 11.7: Get Books by Author: ${author} (async/await) ===`);
  try {
    const response = await axios.get(
      `${BASE_URL}/books/author/${encodeURIComponent(author)}`
    );
    console.log("Books by author retrieved successfully:");
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error(`Error getting books by author ${author}:`, error.message);
  }
};

// ── Task 11: Get books by title using async/await ─────────────────────────────
const getBooksByTitle = async (title) => {
  console.log(`\n=== Task 11.8: Get Books by Title: ${title} (async/await) ===`);
  try {
    const response = await axios.get(
      `${BASE_URL}/books/title/${encodeURIComponent(title)}`
    );
    console.log("Books by title retrieved successfully:");
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error(`Error getting books by title ${title}:`, error.message);
  }
};

// ── Run all ───────────────────────────────────────────────────────────────────
const runAll = async () => {
  // Promise callbacks
  getAllBooksPromise();
  getBookByISBNPromise("1");
  getBooksByAuthorPromise("Jane Austen");
  getBooksByTitlePromise("Things Fall Apart");

  // async/await
  await getAllBooks();
  await getBookByISBN("1");
  await getBooksByAuthor("Jane Austen");
  await getBooksByTitle("Things Fall Apart");
};

module.exports = {
  getAllBooksPromise,
  getBookByISBNPromise,
  getBooksByAuthorPromise,
  getBooksByTitlePromise,
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle
};

// Run if called directly: node general.js
if (require.main === module) {
  runAll();
}