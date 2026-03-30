const express = require("express");
const app = express();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ────────────────────────────────────────────────────────────────────
const booksRoutes   = require("./router/booksRoutes");
const authRoutes    = require("./router/authRoutes");
const reviewRoutes  = require("./router/reviewRoutes");

app.use("/books",   booksRoutes);
app.use("/auth",    authRoutes);
app.use("/reviews", reviewRoutes);

// ── Health check ──────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ message: "Bookshop API running ✓" });
});

// ── Start server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
