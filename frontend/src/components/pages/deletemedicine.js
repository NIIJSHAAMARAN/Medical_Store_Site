import React from "react";
export default function DeleteMedicine({ id, onDelete }) {
  return (
    <button
      className="btn btn-danger btn-sm"
      onClick={() => onDelete(id)}
    >
      Delete
    </button>
  );
}
  // const handleDeleteBook = (bookId) => {
  //   const updatedItems = books.filter((book) => book.id !== bookId);
  //   setBooks(updatedItems);
  // };

  