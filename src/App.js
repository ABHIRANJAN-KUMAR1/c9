import React from 'react';
import BookingForm from './components/BookingForm';

function App() {
  return (
    <div className="App">
      <header>
        <h1>Little Lemon Restaurant</h1>
      </header>
      <main>
        <BookingForm />
      </main>
      <footer>
        <p>&copy; 2025 Little Lemon</p>
      </footer>
    </div>
  );
}

export default App;
