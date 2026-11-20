import ReducerCounter from '../components/ReducerCounter'
import ContextTheme from '../components/ContextTheme'
import ReducerCalculator from '../components/ReducerCalculator'
import StatusBar from '../components/StatusBar'

function HooksPage() {
  return (
    <>
      <StatusBar />
      <ReducerCounter />
      <ReducerCalculator />
      <ContextTheme />
    </>
  )
}

export default HooksPage
