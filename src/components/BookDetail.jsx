import React from 'react';
import PropTypes from 'prop-types';
import 'bootstrap/dist/css/bootstrap.min.css';

const BookDetail = ({ book, onClose }) => {
  if (!book) {
    return <div className="p-3 text-danger">No book data provided.</div>;
  }

  const {
    title = 'No Title Available',
    authors = ['Unknown'],
    publishedDate = 'Unknown',
    description = 'No Description Available',
    publisher = 'Unknown',
  } = book;

  return (
    <div className="modal show d-block" tabIndex="-1" role="dialog">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p><strong>Authors:</strong> {authors.join(', ')}</p>
            <p><strong>Published Date:</strong> {publishedDate}</p>
            <p><strong>Description:</strong> {description}</p>
            <p><strong>Publisher:</strong> {publisher}</p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

BookDetail.propTypes = {
  book: PropTypes.shape({
    title: PropTypes.string,
    authors: PropTypes.arrayOf(PropTypes.string),
    description: PropTypes.string,
    publishedDate: PropTypes.string,
    publisher: PropTypes.string,
  }),
  onClose: PropTypes.func.isRequired,
};

export default BookDetail;
