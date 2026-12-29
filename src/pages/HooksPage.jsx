import ReducerCounter from '../components/ReducerCounter'
import ContextTheme from '../components/ContextTheme'
import LiveThemeContext from '../components/LiveThemeContext'
import { ThemeProvider } from '../ThemeContext'
import ThemeSwitch from '../components/ThemeSwitch'
import ReducerCalculator from '../components/ReducerCalculator'
import StatusBar from '../components/StatusBar'
import MemoryLeakExample from '../components/MemoryLeakExample'
import MemoryLeakPreventionGuide from '../components/MemoryLeakPreventionGuide'
import MemoizedComponentTree from '../components/MemoizedComponentTree'
import MemoizedContextValue from '../components/MemoizedContextValue'

function HooksPage() {
  return (
    <div className="demo-page">
      <div className="demo-card"><StatusBar /></div>
      <div className="demo-card"><ReducerCounter /></div>
      <div className="demo-card"><ReducerCalculator /></div>
      <div className="demo-card"><ContextTheme /></div>
      <div className="demo-card"><LiveThemeContext /></div>
      <div className="demo-card">
        <h2>Custom useTheme hook</h2>
        <p>ThemeProvider owns the theme. ThemeSwitch reads and changes it through useTheme().</p>
        <ThemeProvider><ThemeSwitch /></ThemeProvider>
      </div>
      <div className="demo-card"><MemoryLeakExample /></div>
      <div className="demo-card"><MemoryLeakPreventionGuide /></div>
      <div className="demo-card"><MemoizedComponentTree /></div>
      <div className="demo-card"><MemoizedContextValue /></div>
    </div>
  )
}

export default HooksPage
