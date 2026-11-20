import { useReducer } from 'react'

const initialState = {
  input: '',
  result: 0,
  history: [],
  error: '',
}

function reducer(state, action) {
  switch (action.type) {
    case 'setInput':
      return { ...state, input: action.value, error: '' }
    case 'resetInput':
      return { ...state, input: '', error: '' }
    case 'resetResult':
      return { ...state, result: 0, history: [], error: '' }
    case 'undo': {
      if (state.history.length === 0) return state
      const last = state.history[state.history.length - 1]
      return {
        ...state,
        result: last.before,
        history: state.history.slice(0, -1),
        error: '',
      }
    }
    case 'add':
    case 'subtract':
    case 'multiply':
    case 'divide': {
      if (state.input === '') {
        return { ...state, error: 'Enter a number first.' }
      }

      const value = Number(state.input)
      if (!Number.isFinite(value)) {
        return { ...state, error: 'Enter a valid number.' }
      }
      if (action.type === 'divide' && value === 0) {
        return { ...state, error: 'Cannot divide by zero.' }
      }

      let nextResult
      let symbol
      switch (action.type) {
        case 'add':
          nextResult = state.result + value
          symbol = '+'
          break
        case 'subtract':
          nextResult = state.result - value
          symbol = '−'
          break
        case 'multiply':
          nextResult = state.result * value
          symbol = '×'
          break
        case 'divide':
          nextResult = state.result / value
          symbol = '÷'
          break
      }

      return {
        ...state,
        result: nextResult,
        error: '',
        history: [
          ...state.history,
          { before: state.result, text: `${state.result} ${symbol} ${value} = ${nextResult}` },
        ],
      }
    }
    default:
      return state
  }
}

function ReducerCalculator() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <section aria-labelledby="reducer-calculator-title">
      <h2 id="reducer-calculator-title">useReducer calculator</h2>
      <p>Result: {state.result}</p>
      <input
        aria-label="Number for calculation"
        type="number"
        value={state.input}
        onChange={(e) => dispatch({ type: 'setInput', value: e.target.value })}
        placeholder="Type a number"
      />
      <div>
        <button onClick={() => dispatch({ type: 'add' })}>Add</button>
        <button onClick={() => dispatch({ type: 'subtract' })}>Subtract</button>
        <button onClick={() => dispatch({ type: 'multiply' })}>Multiply</button>
        <button onClick={() => dispatch({ type: 'divide' })}>Divide</button>
      </div>
      <div>
        <button onClick={() => dispatch({ type: 'resetInput' })}>Reset Input</button>
        <button onClick={() => dispatch({ type: 'resetResult' })}>Reset Result</button>
        <button onClick={() => dispatch({ type: 'undo' })} disabled={state.history.length === 0}>
          Undo
        </button>
      </div>
      {state.error && <p role="alert">{state.error}</p>}
      <h3>History</h3>
      {state.history.length === 0 ? (
        <p>No calculations yet.</p>
      ) : (
        <ol>
          {state.history.map((entry, index) => <li key={index}>{entry.text}</li>)}
        </ol>
      )}
    </section>
  )
}

export default ReducerCalculator
