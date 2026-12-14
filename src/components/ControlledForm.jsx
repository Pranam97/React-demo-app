import { useState } from 'react'

function ControlledForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  return (
    <section>
      <h2>Controlled inputs</h2>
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
      <p>Live preview: {name || 'No name'} — {email || 'No email'}</p>
    </section>
  )
}

export default ControlledForm
