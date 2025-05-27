// useBooks.js (updated with AbortController)
import { useState, useEffect } from 'react'
//import { fetchBooks } from './api-client.js'
import { fetchBooks } from './api-client.js'

const useBooks = (query) => {
  const [books, setBooks] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Create an Abort Controller
    const controller = new AbortController() // Create an AbortController instance

    const fetchBookData = async () => {
      setLoading(true)
      setError(null)
      try {
        // const bookData = await fetchBooks(query)
        // pass AbortController signal to fetchBooks
        const bookData = await fetchBooks(query, controller.signal) // Pass signal to fetchBooks
        setBooks(bookData)
      } catch (err) {
        //setError(err.message)
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    if (query) {
      fetchBookData()
    }

// if you refresh the browser, the code below will kick in and abort the requests!
  // return () => {
  //   controller.abort();
  // };

  }, [query])

  return { books, error, loading }
}

export default useBooks
