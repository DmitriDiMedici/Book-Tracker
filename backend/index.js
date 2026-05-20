import express from "express";
import pg from "pg";
import "dotenv/config";
import cors from "cors";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const db = new pg.Client({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});

db.connect();

let currentYear = new Date().getFullYear();

// API Endpoints

app.get("/api/books", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM books WHERE EXTRACT(YEAR FROM created_at) = $1 ORDER BY created_at",
      [currentYear],
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching books: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(port, () => {
  console.log(`API Server running in http://localhost:${port}`);
});
