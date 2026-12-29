import { createContext, memo, useContext, useMemo, useState } from 'react'

const AppContext = createContext(null)

function ComponentC({ label }) {
  // C reads the nearest provider's value and subscribes to its changes.
  const value = useContext(AppContext)
  console.log(`${label}: ComponentC read context`)
  return <p>{label}: {value.a}, {value.b}</p>
}

function ComponentB({ label }) {
  return <ComponentC label={label} />
}

// A can skip a parent-driven render when its label prop is unchanged.
// That does not stop a context change from reaching C.
const ComponentA = memo(function ComponentA({ label }) {
  return <ComponentB label={label} />
})

function NewObjectProvider() {
  // Clicking the button updates count and renders this component again.
  const [count, setCount] = useState(0)
  // The object literal creates a new reference each time, so the provider's
  // value changes and C renders again even though a and b still say the same thing.
  const value = { a: 'hi', b: 'bye' }

  return (
    <div>
      <button onClick={() => setCount(current => current + 1)}>New object: {count}</button>
      <AppContext.Provider value={value}>
        <ComponentA label="New object" />
      </AppContext.Provider>
    </div>
  )
}

function StableObjectProvider() {
  const [count, setCount] = useState(0)
  const a = 'hi'
  const b = 'bye'
  // Clicking still renders this component, but useMemo reuses the same object
  // while a and b are unchanged. The provider does not send C a new value.
  const value = useMemo(() => ({ a, b }), [a, b])

  return (
    <div>
      <button onClick={() => setCount(current => current + 1)}>Same object: {count}</button>
      <AppContext.Provider value={value}>
        <ComponentA label="Same object" />
      </AppContext.Provider>
    </div>
  )
}

function MemoizedContextValue() {
  return (
    <div>
      <h2>useMemo: keeping a context value stable</h2>
      <p>Click each button and check the console. A new value object makes the context consumer C render again, even though A uses React.memo. With useMemo, C can skip rendering while a and b stay the same.</p>
      <NewObjectProvider />
      <StableObjectProvider />
    </div>
  )
}

export default MemoizedContextValue
