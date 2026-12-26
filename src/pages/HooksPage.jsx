import ReducerCounter from '../components/ReducerCounter'
import ContextTheme from '../components/ContextTheme'
import ReducerCalculator from '../components/ReducerCalculator'
import StatusBar from '../components/StatusBar'
import MemoryLeakExample from '../components/MemoryLeakExample'

function HooksPage() {
  return (
    <div className="demo-page">
      <div className="demo-card"><StatusBar /></div>
      <div className="demo-card"><ReducerCounter /></div>
      <div className="demo-card"><ReducerCalculator /></div>
      <div className="demo-card"><ContextTheme /></div>
      <div className="demo-card"><MemoryLeakExample /></div>
    </div>
  )
}

export default HooksPage
