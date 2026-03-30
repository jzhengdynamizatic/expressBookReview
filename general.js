const axios = require("axios");

const BASE_URL = "http://localhost:3000";

// ── Task 11: Async functions using Promises / async-await with Axios ──────────

// Get all books
const getAllBooks = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/books`);
    console.log("=== All Books ===");
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error("Error fetching all books:", error.message);
  }
};

// Get book by ISBN
const getBookByISBN = async (isbn) => {
  try {
    const response = await axios.get(`${BASE_URL}/books/isbn/${isbn}`);
    console.log(`=== Book with ISBN: ${isbn} ===`);
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error(`Error fetching book by ISBN ${isbn}:`, error.message);
  }
};

// Get books by author
const getBooksByAuthor = async (author) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/books/author/${encodeURIComponent(author)}`
    );
    console.log(`=== Books by Author: ${author} ===`);
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error(`Error fetching books by author ${author}:`, error.message);
  }
};

// Get books by title
const getBooksByTitle = async (title) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/books/title/${encodeURIComponent(title)}`
    );
    console.log(`=== Books with Title: ${title} ===`);
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error(`Error fetching books by title ${title}:`, error.message);
  }
};

// Run all demos using Promise chaining
const runWithPromises = () => {
  console.log("\n=== Running with Promise chaining ===\n");

  axios
    .get(`${BASE_URL}/books`)
    .then((res) => {
      console.log("All books (Promise):", Object.keys(res.data).length, "books found");
      return axios.get(`${BASE_URL}/books/isbn/1`);
    })
    .then((res) => {
      console.log("Book ISBN 1 (Promise):", res.data.title);
      return axios.get(`${BASE_URL}/books/author/Jane Austen`);
    })
    .then((res) => {
      console.log("Books by Jane Austen (Promise):", res.data.length, "found");
    })
    .catch((err) => {
      console.error("Promise chain error:", err.message);
    });
};

// Run all demos with async/await
const runWithAsyncAwait = async () => {
  console.log("\n=== Running with async/await ===\n");
  await getAllBooks();
  await getBookByISBN("1");
  await getBooksByAuthor("Jane Austen");
  await getBooksByTitle("Things");
};

// Export functions
module.exports = {
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle,
  runWithPromises,
  runWithAsyncAwait
};

// Run if called directly: node general.js
if (require.main === module) {
  runWithAsyncAwait().then(() => {
    runWithPromises();
  });
}
