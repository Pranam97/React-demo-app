import { memo, useState } from 'react'

function ComponentD() {
  console.log('ComponentD rendered')
  return <p>A → B → C → D</p>
}

function ComponentC() {
  console.log('ComponentC rendered')
  return <ComponentD />
}

function ComponentB() {
  console.log('ComponentB rendered')
  return <ComponentC />
}

// When the count changes, A receives the same props and can skip rendering.
// A calls B, B calls C, and C calls D.
// Since A is memoized, react will skip re-rendering it and use the last rendered result.
// This also prevents B,C and D from re-rendering thus helping in performance optimization
const ComponentA = memo(function ComponentA() {
  console.log('ComponentA rendered')
  return <ComponentB />
})

function MemoizedComponentTree() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h2>React.memo: skipping a child tree</h2>
      <p>Click the button and check the console. A is memoized, so A, B, C, and D do not render again when the count changes.</p>
      <button onClick={() => setCount(current => current + 1)}>Count: {count}</button>
      <ComponentA />
    </div>
  )
}

export default MemoizedComponentTree
