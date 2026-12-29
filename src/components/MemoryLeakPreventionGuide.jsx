import { useEffect, useRef, useState } from 'react'

const codeStyle = {
  overflowX: 'auto',
  padding: '0.75rem',
  borderRadius: '8px',
  background: 'var(--code-bg)',
}

function WindowWidthExample() {
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return <p>Current window width: {width}px. Resize the browser to update it.</p>
}

function BoxWidthExample() {
  const boxRef = useRef(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const box = boxRef.current
    if (!box) return

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.contentRect.width))
    })
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={boxRef}
      style={{ width: '300px', maxWidth: '100%', resize: 'horizontal', overflow: 'auto', border: '1px solid currentColor', padding: '0.75rem', boxSizing: 'border-box' }}
    >
      Drag the right edge to resize this box. Width: {width}px.
    </div>
  )
}

function LimitedCacheExample() {
  const cacheRef = useRef(new Map())
  const nextIdRef = useRef(1)
  const [keys, setKeys] = useState([])

  function addItem() {
    const key = `item-${nextIdRef.current++}`
    const cache = cacheRef.current
    cache.set(key, { label: key })
    if (cache.size > 5) cache.delete(cache.keys().next().value)
    setKeys([...cache.keys()])
  }

  return (
    <div>
      <button type="button" onClick={addItem}>Add cached item</button>
      <p>Cached items ({keys.length}/5): {keys.join(', ') || 'none yet'}</p>
    </div>
  )
}

function MemoryLeakPreventionGuide() {
  const [showExamples, setShowExamples] = useState(true)

  return (
    <section>
      <h2>Memory leak prevention guide</h2>
      <p>
        These examples show resources that can keep callbacks or data alive after a
        component disappears. Use the button to unmount the live examples; their
        effects clean up when you do.
      </p>
      <button type="button" onClick={() => setShowExamples(current => !current)}>
        {showExamples ? 'Unmount examples' : 'Mount examples'}
      </button>

      {/* window outlives this component, so remove its resize listener on unmount. */}
      <h3>1. Window event listener</h3>
      <p>
        Without <code>removeEventListener</code>, each mount leaves another resize
        handler attached to <code>window</code>. This example removes the same handler
        it added.
      </p>
      {showExamples && <WindowWidthExample />}
      <pre style={codeStyle}>{`useEffect(() => {
  function handleResize() {
    setWidth(window.innerWidth)
  }

  window.addEventListener('resize', handleResize)
  return () => window.removeEventListener('resize', handleResize)
}, [])`}</pre>

      {/* Disconnect the observer so it stops watching the box after unmount. */}
      <h3>2. ResizeObserver</h3>
      <p>
        An observer can keep watching a DOM element and hold its callback in memory.
        <code>disconnect()</code> stops it when the box unmounts.
      </p>
      {showExamples && <BoxWidthExample />}
      <pre style={codeStyle}>{`useEffect(() => {
  const box = boxRef.current
  if (!box) return

  const observer = new ResizeObserver(([entry]) => {
    setWidth(Math.round(entry.contentRect.width))
  })
  observer.observe(box)
  return () => observer.disconnect()
}, [])`}</pre>

      {/* Limit stored entries so a long-lived cache cannot grow without bound. */}
      <h3>3. Growing cache</h3>
      <p>
        A long-lived cache that stores every result can keep growing. Here, adding
        a sixth item removes the oldest one, so this cache holds at most five items.
      </p>
      {showExamples && <LimitedCacheExample />}
      <pre style={codeStyle}>{`const cache = cacheRef.current
cache.set(key, { label: key })
if (cache.size > 5) cache.delete(cache.keys().next().value)`}</pre>

      {/* Close the connection on unmount so it cannot keep delivering messages. */}
      <h3>4. WebSocket connection</h3>
      <p>
        A WebSocket should close when its component unmounts. This code is shown
        without opening a connection because this app has no WebSocket endpoint.
      </p>
      <pre style={codeStyle}>{`useEffect(() => {
  const socket = new WebSocket(socketUrl)
  socket.onmessage = event => setMessage(event.data)

  return () => {
    socket.onmessage = null
    socket.close()
  }
}, [socketUrl])`}</pre>
    </section>
  )
}

export default MemoryLeakPreventionGuide
