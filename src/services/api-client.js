// api-client-signal.js - after using AbortController
const BASE_URL = 'https://www.googleapis.com/books/v1'

export const fetchBooks = async (query, signal) => {
  try {
    const response = await fetch(`${BASE_URL}/volumes?q=${query}`, { signal })
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data = await response.json()
    return data.items || []
  } catch (error) {
    if (error.name === 'AbortError') {
      console.log('Request aborted')
    } else {
      throw error
    }
  }
}
