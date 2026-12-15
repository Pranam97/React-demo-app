import { useState } from 'react'

// IDs belong to the data and stay the same when items move or are removed.
const initialDesserts = [
  { id: 'cake', name: 'Chocolate Cake' },
  { id: 'brownie', name: 'Brownie' },
  { id: 'cheesecake', name: 'Cheesecake' },
]

// Each row has its own state, so we can see which item React associates it with.
function DessertRow({ dessert }) {
  const [note, setNote] = useState('')

  return (
    <li>
      <label>
        {dessert.name}:{' '}
        <input
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Enter a note"
        />
      </label>
    </li>
  )
}

export default function KeyExamples() {
  const [desserts, setDesserts] = useState(initialDesserts)
  const [resetVersion, setResetVersion] = useState(0)

  function addDessert() {
    // Generate an ID once in the event handler, then store it with the new item.
    const newDessert = { id: crypto.randomUUID(), name: 'Ice Cream' }
    setDesserts((current) => [...current, newDessert])
  }

  function resetExamples() {
    setDesserts(initialDesserts)
    // Intentionally changing a key remounts the lists and clears their row state.
    setResetVersion((version) => version + 1)
  }

  return (
    <section className="demo-page keys-page">
      <h1>React key examples</h1>
      <p>
        Enter a note beside Brownie in both lists, then remove the first dessert.
        Compare which dessert keeps your note.
      </p>
      <div className="button-row">
        <button
          onClick={() => setDesserts((current) => current.slice(1))}
          disabled={desserts.length === 0}
        >
          Remove first dessert
        </button>
        <button onClick={() => setDesserts((current) => [...current].reverse())}>
          Reverse order
        </button>
        <button onClick={addDessert}>Add Ice Cream</button>
        <button onClick={resetExamples}>Reset examples</button>
      </div>

      <div className="demo-grid" key={resetVersion}>
        <section className="demo-card" aria-labelledby="stable-key-title">
          <h2 id="stable-key-title">1. Stable ID keys</h2>
          <p><code>key={'{dessert.id}'}</code> keeps the note with its dessert.</p>
          <ul>
            {desserts.map((dessert) => (
              <DessertRow key={dessert.id} dessert={dessert} />
            ))}
          </ul>
        </section>

        <section className="demo-card" aria-labelledby="index-key-title">
          <h2 id="index-key-title">2. Index keys in a changing list</h2>
          <p><code>key={'{index}'}</code> keeps row state at its position.</p>
          <ul>
            {/* Intentionally incorrect for this changing list: compare with IDs above. */}
            {desserts.map((dessert, index) => (
              <DessertRow key={index} dessert={dessert} />
            ))}
          </ul>
        </section>
      </div>

      <h2>3. Generate an ID when adding an item</h2>
      <p>
        Add Ice Cream generates and stores a UUID once per click. Multiple Ice
        Cream items have separate IDs, even though their names are the same.
      </p>
      <p>Reset examples deliberately changes the list container key to clear all notes.</p>
    </section>
  )
}
