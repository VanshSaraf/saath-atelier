'use client';

import {useState} from 'react';

const initialState = {
  name: '',
  email: '',
  phone: '',
  service: 'Matchmaking',
  message: '',
};

export default function InquiryForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState({type: '', message: ''});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = event => {
    const {name, value} = event.target;
    setForm(current => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async event => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({type: '', message: ''});

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Something went wrong.');
      }

      setStatus({
        type: 'success',
        message: result.message,
      });
      setForm(initialState);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            required
          />
        </label>
        <label>
          <span>Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </label>
        <label>
          <span>Phone</span>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            required
          />
        </label>
        <label>
          <span>Service</span>
          <select name="service" value={form.service} onChange={handleChange}>
            <option>Matchmaking</option>
            <option>Wedding Planning</option>
            <option>Photography & Decor</option>
            <option>Full Concierge</option>
          </select>
        </label>
      </div>

      <label>
        <span>Tell us what you need</span>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Share a few details about your wedding plans, preferred city, or matchmaking goals."
          rows="5"
          required
        />
      </label>

      <div className="form-actions">
        <button type="submit" className="primary-button" disabled={submitting}>
          {submitting ? 'Sending...' : 'Send Inquiry'}
        </button>
        {status.message ? (
          <p className={`form-status ${status.type}`}>{status.message}</p>
        ) : null}
      </div>
    </form>
  );
}
