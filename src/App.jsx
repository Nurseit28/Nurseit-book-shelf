// App.jsx template

/** @format */

/**
 * NOTE:::
 * This is the code that would go into the project's main App.jsx
 * I put it here so that the main App.jsx is clean
 * as we are building other, small components throughout the
 * course.
 */

import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';

function App() {
  // Пример использования useState
  const [count, setCount] = useState(0);

  return (
    <div className="container mt-5">
      <h1>Hello from App</h1>
      <p>Current count: {count}</p>
      <button className="btn btn-primary" onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default App;
