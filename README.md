# Bookshop API — IBM Backend Final Project

## Setup

```bash
npm install
node index.js
```

Server runs on `http://localhost:3000`

---

## cURL Commands by Task

### Task 2 — getAllBooks
```bash
curl -s http://localhost:3000/books
```

### Task 3 — getbooksbyISBN
```bash
curl -s http://localhost:3000/books/isbn/1
```

### Task 4 — getbooksbyauthor
```bash
curl -s "http://localhost:3000/books/author/Jane%20Austen"
```

### Task 5 — getbooksbytitle
```bash
curl -s "http://localhost:3000/books/title/Things"
```

### Task 6 — getbookreview
```bash
curl -s http://localhost:3000/books/review/1
```

### Task 7 — register
```bash
curl -s -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"myuser","password":"mypassword"}'
```

### Task 8 — login
```bash
curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"myuser","password":"mypassword"}'
```

> Copy the `token` from the response for the next tasks.

### Task 9 — reviewadded
```bash
curl -s -X PUT "http://localhost:3000/reviews/1?review=Great%20book!" \
  -H "Authorization: Bearer <YOUR_TOKEN>"
```

### Task 10 — deletereview
```bash
curl -s -X DELETE http://localhost:3000/reviews/1 \
  -H "Authorization: Bearer <YOUR_TOKEN>"
```

### Task 11 — general.js (async/await + Axios)
```bash
node general.js
```

---

## Project Structure

```
bookshop/
├── index.js              # Express app entry point
├── books.js              # Books data (JSON)
├── users.js              # Users in-memory storage
├── general.js            # Task 11: async/await + Promises with Axios
├── middleware/
│   └── auth.js           # JWT authentication middleware
└── router/
    ├── booksRoutes.js    # Tasks 2–6 (public)
    ├── authRoutes.js     # Tasks 7–8 (register/login)
    └── reviewRoutes.js   # Tasks 9–10 (protected)
```
