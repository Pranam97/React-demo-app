import { createContext, useContext } from 'react'

const ThemeContext = createContext('light')

function ThemeButton() {
  const theme = useContext(ThemeContext)
  return <button>Theme: {theme}</button>
}

function Page() {
  return <ThemeButton />
}

function ContextTheme() {
  return (
    <div>
      <h2>useContext example</h2>
      <ThemeContext.Provider value="dark">
        <Page />
      </ThemeContext.Provider>
    </div>
  )
}

export default ContextTheme
