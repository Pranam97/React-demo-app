import { useState } from 'react'
import styles from './FeedbackForm.module.css'

function FeedbackForm() {
  const [rating, setRating] = useState('')
  const [feedback, setFeedback] = useState('')
  const [submitted, setSubmitted] = useState(null)
  const ratingNumber = Number(rating)
  const canSubmit = rating !== '' && Number.isInteger(ratingNumber)
    && ratingNumber >= 1 && ratingNumber <= 10 && feedback.trim() !== ''

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted({ rating: ratingNumber, feedback: feedback.trim() })
    setRating('')
    setFeedback('')
  }

  return (
    <section className={styles.card}>
      <h2>Feedback form</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label htmlFor="feedback-rating">Rating (1 to 10)</label>
        <input
          id="feedback-rating"
          type="number"
          min="1"
          max="10"
          step="1"
          required
          value={rating}
          onChange={(event) => setRating(event.target.value)}
        />
        <label htmlFor="feedback-comment">Feedback</label>
        <textarea
          id="feedback-comment"
          required
          value={feedback}
          onChange={(event) => setFeedback(event.target.value)}
        />
        <button type="submit" disabled={!canSubmit}>Submit feedback</button>
      </form>
      {submitted && <p className={styles.success}>Submitted: {submitted.rating}/10 — {submitted.feedback}</p>}
    </section>
  )
}

export default FeedbackForm
