import ClickTracker from '../components/UseRefCount'
import TextInputWithFocusButton from '../components/UseRefDOM'

function RefsPage() {
  return (
    <div className="demo-page">
      <section className="demo-card">
        <h2>Track clicks with a ref</h2>
        <ClickTracker />
      </section>
      <section className="demo-card">
        <h2>Focus an input with a ref</h2>
        <div className="field-row"><TextInputWithFocusButton /></div>
      </section>
    </div>
  )
}

export default RefsPage
