import { useReducer } from 'react'

function reducer(count, action) {
  if (action.type === 'increment') return count + 1
  if (action.type === 'reset') return 0
  return count
}

function ReducerCounter() {
  // With useReducer, you pass the action to dispatch, not the state
  // React keeps track of the current state and calls your reducer with both arguments:
  // React stores the count returned by reducer and renders again.
  const [count, dispatch] = useReducer(reducer, 0)

  return (
    <div>
      <h2>useReducer example</h2>
      <p>{count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>Add</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  )
}

export default ReducerCounter
