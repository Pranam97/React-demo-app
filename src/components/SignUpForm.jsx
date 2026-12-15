import { useState } from 'react'

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

const PasswordErrorMessage = () => (
  <p className="FieldError" role="alert">Password should have at least 8 characters</p>
)

function SignUpForm() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState({ value: '', isTouched: false })
  const [role, setRole] = useState('role')

  const getIsFormValid = () => (
    firstName.trim() !== '' &&
    validateEmail(email) &&
    password.value.length >= 8 &&
    role !== 'role'
  )

  const clearForm = () => {
    setFirstName('')
    setLastName('')
    setEmail('')
    setPassword({ value: '', isTouched: false })
    setRole('role')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!getIsFormValid()) return
    alert('Account created!')
    clearForm()
  }

  return (
    <section className="signup-form">
      <form onSubmit={handleSubmit}>
        <fieldset aria-labelledby="signup-title">
          <h2 id="signup-title">Sign Up</h2>
          <div className="Field">
            <label htmlFor="signup-first-name">First name <sup>*</sup></label>
            <input
              id="signup-first-name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              placeholder="First name"
            />
          </div>
          <div className="Field">
            <label htmlFor="signup-last-name">Last name</label>
            <input
              id="signup-last-name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              placeholder="Last name"
            />
          </div>
          <div className="Field">
            <label htmlFor="signup-email">Email address <sup>*</sup></label>
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email address"
            />
          </div>
          <div className="Field">
            <label htmlFor="signup-password">Password <sup>*</sup></label>
            <input
              id="signup-password"
              value={password.value}
              type="password"
              onChange={(event) => setPassword({ ...password, value: event.target.value })}
              onBlur={() => setPassword({ ...password, isTouched: true })}
              placeholder="Password"
            />
            {password.isTouched && password.value.length < 8 ? <PasswordErrorMessage /> : null}
          </div>
          <div className="Field">
            <label htmlFor="signup-role">Role <sup>*</sup></label>
            <select id="signup-role" value={role} onChange={(event) => setRole(event.target.value)}>
              <option value="role">Role</option>
              <option value="individual">Individual</option>
              <option value="business">Business</option>
            </select>
          </div>
          <button type="submit" disabled={!getIsFormValid()}>Create account</button>
        </fieldset>
      </form>
    </section>
  )
}

export default SignUpForm
