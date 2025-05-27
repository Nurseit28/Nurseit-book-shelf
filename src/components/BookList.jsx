// BookList.jsx
// Import necessary libraries
import React from 'react';
import PropTypes from 'prop-types';
import ReadMore from './ReadMore'; 
import BookCard from './BookCard';

const BookList = ({ books, query }) => {
  return (
    <div className="mt-4">
      {/* Heading to show the current search query */}
      <h3 className="text-center">Book Search Results for "{query}"</h3>
      

      {/* Check if books are available */}
      {books.length > 0 ? (
        <div className="row">
          {books.map((book) => (
  <BookCard key={book.id} book={book} />
))}
        </div>
      ) : (
        <p className="text-center">No books found for "{query}"</p>
      )}
    </div>
  );
};

// Define PropTypes for the component
BookList.propTypes = {
  books: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      volumeInfo: PropTypes.shape({
        title: PropTypes.string,
        authors: PropTypes.arrayOf(PropTypes.string),
        description: PropTypes.string,
        publisher: PropTypes.string,
      }).isRequired,
    })
  ).isRequired,
  query: PropTypes.string.isRequired,
};

export default BookList;
