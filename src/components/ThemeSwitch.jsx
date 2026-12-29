import { useTheme } from '../ThemeContext'
import './ThemeSwitch.css'

function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="theme-switch-example" data-theme={theme}>
      <label className="theme-switch">
        <input type="checkbox" checked={theme === 'light'} onChange={toggleTheme} />
        <span className="theme-switch-slider" aria-hidden="true" />
        <span>Light theme</span>
      </label>
      <p>Current theme: {theme}</p>
    </div>
  )
}

export default ThemeSwitch
