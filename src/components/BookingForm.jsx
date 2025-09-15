import React, { useState } from 'react';

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    diners: 1
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.date || !formData.time) {
      setError('Please fill all required fields');
      return;
    }
    alert(`Booking Confirmed for ${formData.name} on ${formData.date} at ${formData.time}`);
    setFormData({ name: '', email: '', date: '', time: '', diners: 1 });
    setError('');
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h2>Book a Table</h2>
      {error && <p className="error">{error}</p>}

      <label htmlFor="name">Name:</label>
      <input
        type="text"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        aria-label="Your Name"
        required
      />

      <label htmlFor="email">Email:</label>
      <input
        type="email"
        id="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        aria-label="Your Email"
        required
      />

      <label htmlFor="date">Date:</label>
      <input
        type="date"
        id="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        aria-label="Booking Date"
        required
      />

      <label htmlFor="time">Time:</label>
      <input
        type="time"
        id="time"
        name="time"
        value={formData.time}
        onChange={handleChange}
        aria-label="Booking Time"
        required
      />

      <label htmlFor="diners">Number of Diners:</label>
      <input
        type="number"
        id="diners"
        name="diners"
        min="1"
        value={formData.diners}
        onChange={handleChange}
        aria-label="Number of Diners"
      />

      <button type="submit">Book Now</button>
    </form>
  );
}

export default BookingForm;
