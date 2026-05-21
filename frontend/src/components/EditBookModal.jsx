import React, { useRef, useEffect, useState } from "react";

function EditBookModal({ isOpen, onClose, onEdit, book }) {
  const modalRef = useRef(null);
  const [rating, setRating] = useState(book ? Number(book.score) : 0);
  const [hover, setHover] = useState(0);

  //star stuff
  useEffect(() => {
    if (isOpen) {
      modalRef.current?.showModal();
    } else {
      modalRef.current?.close();
    }
  }, [isOpen]);

  const calculateStarValue = (e, baseValue) => {
    const rect = e.target.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const isHalf = mouseX < rect.width / 2;
    return isHalf ? baseValue - 0.5 : baseValue;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedBook = Object.fromEntries(formData.entries());

    onEdit(book.id, updatedBook);
  };

  if (!book) return null;

  return (
    <dialog ref={modalRef} className="modal" onCancel={onClose}>
      <div className="modal-header">
        <h3>Edit book</h3>
        <button className="close-x" onClick={onClose} type="button">
          &times;
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="edit-title">Book Title</label>
          <input
            type="text"
            name="title"
            id="edit-title"
            required
            defaultValue={book.title}
          />
        </div>
        <div className="form-group">
          <label htmlFor="edit-author">Author</label>
          <input
            type="text"
            name="author"
            id="edit-author"
            required
            defaultValue={book.author}
          />
        </div>
        <div className="form-group">
          <label htmlFor="edit-cover_url">Cover URL</label>
          <input
            type="url"
            name="cover_url"
            id="edit-cover_url"
            required
            defaultValue={book.cover_url}
          />
        </div>
        <div className="form-group">
          <label>Rating</label>
          <div className="rating-input" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((star) => {
              const displayValue = hover || rating;
              let starClass = "fa-regular fa-star";
              if (displayValue >= star) starClass = "fa-solid fa-star";
              else if (displayValue >= star - 0.5)
                starClass = "fa-solid fa-star-half-stroke";

              return (
                <i
                  key={star}
                  className={starClass}
                  onMouseMove={(e) => setHover(calculateStarValue(e, star))}
                  onClick={(e) => setRating(calculateStarValue(e, star))}
                  style={{ cursor: "pointer" }}
                ></i>
              );
            })}
          </div>
          <input type="hidden" name="score" value={rating} required min="0.5" />
        </div>
        <div className="form-group">
          <label htmlFor="edit-comment">Comment</label>
          <textarea
            name="comment"
            id="edit-comment"
            rows="3"
            required
            defaultValue={book.comment}
          ></textarea>
        </div>
        <div className="modal-actions">
          <button type="button" className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-submit">
            Save changes
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default EditBookModal;
