import { createContext, useContext } from 'react'

const ThemeContext = createContext('light')

function ThemeLabel() {
  const theme = useContext(ThemeContext)
  return <p>Theme: {theme}</p>
}

function Page() {
  return <ThemeLabel />
}

function ContextTheme() {
  return (
    <div>
      <h2>Context with a fixed value</h2>
      <p>Without a Provider, the value comes from createContext('light'):</p>
      <ThemeLabel />
      <p>Inside the Provider, Page does not need to pass a theme prop:</p>
      <ThemeContext.Provider value="dark">
        <Page />
      </ThemeContext.Provider>
    </div>
  )
}

export default ContextTheme
