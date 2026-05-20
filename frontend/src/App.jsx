import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Subheader from "./components/Subheader";
import BookCard from "./components/BookCard";
import AddBookModal from "./components/AddBookModal";

function App() {
  let currentYear = new Date().getFullYear();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [books, setBooks] = useState([]);

  // Fetching data from API
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/books");
        const data = await response.json();
        setBooks(data);
      } catch (error) {
        console.error("Error fetching books: ", error);
      }
    };
    fetchBooks();
  }, []);

  let bookCount = books.length;

  return (
    <>
      <main>
        <Header
          currentYear={currentYear}
          onOpenModal={() => setIsModalOpen(true)}
        />
        <Subheader currentYear={currentYear} bookCount={bookCount} />
        <div className="container book-grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </main>
      <Footer />
      <AddBookModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

export default App;
