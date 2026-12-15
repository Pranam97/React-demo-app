import { useState } from 'react'

function ControlledForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted({ name, email })
    setName('')
    setEmail('')
  }

  return (
    <section>
      <h2>Controlled inputs</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="controlled-name">Name</label>
        <input
          id="controlled-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <label htmlFor="controlled-email">Email</label>
        <input
          id="controlled-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
      <p>Live preview: {name} --- {email}</p>
      {submitted && <p>Submitted: {submitted.name} — {submitted.email}</p>}
    </section>
  )
}

export default ControlledForm
