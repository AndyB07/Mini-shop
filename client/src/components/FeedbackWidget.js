import React, { useState } from 'react'

const FeedbackWidget = () => {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    rating: '😊 Easy',
    comment: '',
  })

  const handleSubmit = async () => {
    try {
      // Send feedback to backend (if you have a feedback endpoint)
      const feedbackData = {
        page: window.location.pathname,
        rating: form.rating,
        comment: form.comment,
        timestamp: new Date().toISOString(),
      }
      
      console.log('Feedback submitted:', feedbackData)
      
      // Optionally send to your backend:
      // await fetch('http://localhost:5000/api/feedback', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(feedbackData)
      // })
      
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setForm({ rating: '😊 Easy', comment: '' })
      }, 3000)
    } catch (err) {
      console.error('Error submitting feedback:', err)
    }
  }

  if (submitted) {
    return (
      <div style={styles.widget}>
        <span>✅ Thanks for your feedback!</span>
      </div>
    )
  }

  return (
    <div style={styles.widget}>
      <label style={styles.label}>Was this page helpful?</label>
      <select
        value={form.rating}
        onChange={(e) => setForm({ ...form, rating: e.target.value })}
        style={styles.select}
        aria-label="Rate difficulty"
      >
        <option>😕 Hard</option>
        <option>😐 OK</option>
        <option>😊 Easy</option>
      </select>
      <input
        type="text"
        placeholder="Comment? (optional)"
        value={form.comment}
        onChange={(e) => setForm({ ...form, comment: e.target.value })}
        style={styles.input}
        maxLength={100}
      />
      <button onClick={handleSubmit} style={styles.button}>
        Send
      </button>
    </div>
  )
}

const styles = {
  widget: {
    position: 'fixed',
    bottom: 20,
    right: 20,
    background: '#fff',
    padding: '12px 16px',
    borderRadius: 8,
    boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
    display: 'flex',
    gap: 8,
    alignItems: 'center',
    zIndex: 999,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    fontSize: '14px',
  },
  label: {
    fontWeight: 500,
    minWidth: '80px',
  },
  select: {
    padding: '6px 8px',
    borderRadius: 4,
    border: '1px solid #ddd',
    fontSize: '14px',
    cursor: 'pointer',
    backgroundColor: '#fff',
  },
  input: {
    padding: '6px 8px',
    borderRadius: 4,
    border: '1px solid #ddd',
    fontSize: '14px',
    width: 150,
    fontFamily: 'inherit',
  },
  button: {
    padding: '6px 12px',
    background: '#4F46E5',
    color: '#fff',
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 500,
    transition: 'background 0.2s',
  },
}

export default FeedbackWidget
