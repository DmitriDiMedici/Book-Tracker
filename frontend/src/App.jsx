import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Subheader from "./components/Subheader";
import BookCard from "./components/BookCard";
import AddBookModal from "./components/AddBookModal";
import EditBookModal from "./components/EditBookModal";

function App() {
  let currentYear = new Date().getFullYear();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [books, setBooks] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [bookToEdit, setBookToEdit] = useState(null);

  // Fetching data from server API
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

  // Data Handlers
  const handleDeleteBook = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/api/books/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setBooks(books.filter((book) => book.id !== id));
      } else {
        console.error("Error trying to delete book from server");
      }
    } catch (error) {
      console.error("Connection error", error);
    }
  };

  const handleAddBook = async (newBook) => {
    try {
      const response = await fetch("http://localhost:3000/api/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newBook),
      });

      if (response.ok) {
        const savedBook = await response.json();
        setBooks([savedBook, ...books]);
        setIsModalOpen(false);
      } else {
        console.error("Failed to save the book on server");
      }
    } catch (error) {
      console.error("Connection error: ", error);
    }
  };

  const handleEditBook = async (id, updatedBook) => {
    try {
      const response = await fetch(`http://localhost:3000/api/books/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedBook),
      });

      if (response.ok) {
        const savedBook = await response.json();
        setBooks(books.map((book) => (book.id === id ? savedBook : book)));
        setIsEditModalOpen(false);
        setBookToEdit(null);
      } else {
        console.error("Failed to update the book in server");
      }
    } catch (error) {
      console.error("Connection error: ", error);
    }
  };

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
            <BookCard
              key={book.id}
              book={book}
              onDelete={handleDeleteBook}
              onEditClick={() => {
                setBookToEdit(book);
                setIsEditModalOpen(true);
              }}
            />
          ))}
        </div>
      </main>
      <Footer />
      {isModalOpen && (
        <AddBookModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddBook}
        />
      )}
      <EditBookModal
        key={bookToEdit ? bookToEdit.id : "empty-modal"}
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setBookToEdit(null);
        }}
        onEdit={handleEditBook}
        book={bookToEdit}
      />
    </>
  );
}

export default App;
