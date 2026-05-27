# Book Tracker

A full-stack web application designed to keep track of every book you read throughout the year. Log your reading journey, rate your favorite books, and write personal reviews.

## Preview
<img width="1277" height="652" alt="Books-ezgif com-crop (2)" src="https://github.com/user-attachments/assets/3e0e633f-81d2-4fb3-8271-49ac5912571a" />



## Features

- **Full CRUD Operations:** Seamlessly add, view, edit, and delete your book reviews.
- **Smart Auto-fill:** Integrated with the [Open Library API](https://openlibrary.org/developers/api) to automatically fetch book titles, authors, and cover images with a single click.
- **Interactive Rating System:** Custom built UI to rate books from 0.5 to 5 stars.
- **Responsive UI:** Built with modern React for a smooth, single-page application experience.

## Tech Stack

**Frontend:**

- React.js
- HTML5 / CSS3

**Backend:**

- Node.js
- Express.js
- RESTful API architecture

**Database:**

- PostgreSQL

---

## For Developers: Run Locally

If you want to clone this repository and explore the code on your local machine, follow these steps:

### 1. Database Setup

Make sure you have PostgreSQL installed. Create a new database and execute your SQL schema to set up the required tables.

### 2. Backend Setup (Terminal 1)

Navigate to the server directory, install dependencies, and start the API:

```bash
cd backend
npm install
npm start
```

### 3. Frontend Setup (Terminal 2)

Open a new terminal, navigate to the React app directory, install dependencies, and start the frontend:

```bash
cd frontend
npm install
npm run dev
```

## 🗺️ Roadmap

- [x] Refactor frontend from Vanilla JS to React.
- [x] Integrate Open Library API for smart search.
- [ ] Deploy backend and database.
- [ ] Deploy frontend.
