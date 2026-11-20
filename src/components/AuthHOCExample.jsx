function withAuth(Component) {
  return function ProtectedComponent({ isLoggedIn, ...props }) {
    if (!isLoggedIn) {
      return <p>Please log in first.</p>
    }

    return <Component {...props} />
  }
}

function Profile({ name }) {
  return <h1>Welcome, {name}</h1>
}

function Settings({ email }) {
  return <p>Email: {email}</p>
}

const ProtectedProfile = withAuth(Profile)
const ProtectedSettings = withAuth(Settings)

function AuthHOCExample({ view, isLoggedIn, name, email }) {
  return (
    <>
      {(view === 'profile' || view === 'both') &&
        <ProtectedProfile isLoggedIn={isLoggedIn} name={name} />}
      {(view === 'settings' || view === 'both') &&
        <ProtectedSettings isLoggedIn={isLoggedIn} email={email} />}
    </>
  )
}

export default AuthHOCExample
