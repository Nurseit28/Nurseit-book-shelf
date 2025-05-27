import React from 'react';
import PropTypes from 'prop-types';
import ReadMore from './ReadMore';

const BookCard = ({ book }) => {
  const { title, authors, description, publishedDate, imageLinks } = book.volumeInfo;

  return (
    <div className="card mb-3" style={{ maxWidth: '540px' }}>
      <div className="row g-0">
        <div className="col-md-4">
          <img
            src={imageLinks?.thumbnail || 'https://via.placeholder.com/128x200'}
            alt={title || 'No Thumbnail'}
            className="img-fluid rounded-start"
          />
        </div>

        <div className="col-md-8">
          <div className="card-body">
            <h5 className="card-title">{title || 'No Title Available'}</h5>
            <p className="card-text">
              <strong>Authors:</strong> {authors ? authors.join(', ') : 'Unknown'}
            </p>
            <p className="card-text">
              <strong>Description:</strong>{' '}
              {description ? <ReadMore book={book.volumeInfo} /> : 'No Description Available'}
            </p>
            <p className="card-text">
              <small className="text-muted">
                <strong>Published Year:</strong> {publishedDate || 'Unknown'}
              </small>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

BookCard.propTypes = {
  book: PropTypes.shape({
    volumeInfo: PropTypes.shape({
      title: PropTypes.string,
      authors: PropTypes.arrayOf(PropTypes.string),
      description: PropTypes.string,
      publishedDate: PropTypes.string,
      imageLinks: PropTypes.shape({
        thumbnail: PropTypes.string,
      }),
    }).isRequired,
  }).isRequired,
};

export default BookCard;
