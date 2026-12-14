import { useRef, useState } from 'react'

function UncontrolledForm() {
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const [submitted, setSubmitted] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted({
      name: nameRef.current.value,
      email: emailRef.current.value,
    })
  }

  return (
    <section>
      <h2>Uncontrolled inputs</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="uncontrolled-name">Name</label>
        <input id="uncontrolled-name" ref={nameRef} defaultValue="Ava" />
        <label htmlFor="uncontrolled-email">Email</label>
        <input id="uncontrolled-email" type="email" ref={emailRef} defaultValue="ava@example.com" />
        <button type="submit">Read values</button>
      </form>
      {submitted && <p>Submitted: {submitted.name} — {submitted.email}</p>}
    </section>
  )
}

export default UncontrolledForm
