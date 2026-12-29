import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext(null)

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')
  const value = { theme, setTheme }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

function ThemeToggleButton() {
  const { theme, setTheme } = useContext(ThemeContext)

  return (
    <button
      type="button"
      onClick={() => setTheme(current => current === 'light' ? 'dark' : 'light')}
    >
      Switch to {theme === 'light' ? 'dark' : 'light'}
    </button>
  )
}

function Toolbar() {
  return <ThemeToggleButton />
}

function ThemePreview() {
  const { theme } = useContext(ThemeContext)
  const isDark = theme === 'dark'

  return (
    <div
      aria-live="polite"
      style={{
        padding: '1rem',
        borderRadius: '8px',
        background: isDark ? '#1f2937' : '#f1f5f9',
        color: isDark ? '#f9fafb' : '#1f2937',
      }}
    >
      Current theme: {theme}
    </div>
  )
}

function LiveThemeContext() {
  return (
    <section>
      <h2>Context with live state</h2>
      <p>
        ThemeProvider owns the theme state. Toolbar passes no theme props;
        its button and the preview read the same Context value.
      </p>
      <ThemeProvider>
        <Toolbar />
        <ThemePreview />
      </ThemeProvider>
    </section>
  )
}

export default LiveThemeContext
