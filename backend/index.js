import express from "express";
import pg from "pg";
import "dotenv/config";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const { Pool } = pg;
const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

db.on("error", (err, client) => {
  console.error("Error connecting to DB: ", err.message);
});

let currentYear = new Date().getFullYear();

// API Endpoints
// Get
app.get("/api/books", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM books WHERE EXTRACT(YEAR FROM created_at) = $1 ORDER BY created_at DESC",
      [currentYear],
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching books: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Add
app.post("/api/books", async (req, res) => {
  const { title, author, cover_url, score, comment } = req.body;

  try {
    const result = await db.query(
      "INSERT INTO books (title, author, cover_url, score, comment) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [title, author, cover_url, score, comment],
    );
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Failed to save over DataBase: ", error);
    res.status(500).json({ message: "Failed to save the book" });
  }
});

// Edit
app.put("/api/books/:id", async (req, res) => {
  const bookId = req.params.id;
  const { title, author, cover_url, score, comment } = req.body;

  try {
    const result = await db.query(
      "UPDATE books SET title = $1, author = $2, cover_url = $3, score = $4, comment = $5 WHERE id = $6 RETURNING *",
      [title, author, cover_url, score, comment, bookId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Failed to update the book: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Delete
app.delete("/api/books/:id", async (req, res) => {
  const bookId = req.params.id;

  try {
    await db.query("DELETE from books WHERE id = $1", [bookId]);
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    console.error("Failed to delete the book: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(port, () => {
  console.log(`API Server running in http://localhost:${port}`);
});
