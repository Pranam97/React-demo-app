import { useEffect, useState } from 'react'

function Timer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    // Without the cleanup below, every mount would leave another timer running.
    const intervalId = setInterval(() => {
      setSeconds(current => current + 1)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [])

  return <p>Timer has been running for {seconds} seconds.</p>
}

function MemoryLeakExample() {
  const [showTimer, setShowTimer] = useState(false)

  return (
    <section>
      <h2>Memory leaks and cleanup</h2>
      <p>
        A memory leak happens when the app keeps something it no longer needs.
        A timer can keep a callback and its data in memory after a component disappears.
      </p>
      <p>
        Mount and unmount this timer a few times. Without cleanup, each mount would
        leave another interval running, wasting memory and CPU.
      </p>
      <button type="button" onClick={() => setShowTimer(current => !current)}>
        {showTimer ? 'Unmount timer' : 'Mount timer'}
      </button>
      {showTimer ? <Timer /> : <p>Timer is unmounted.</p>}
      <p>
        In the code, <code>useEffect</code> starts the interval and returns a cleanup
        function that calls <code>clearInterval</code>. React runs that cleanup when
        the timer unmounts, so the old interval stops.
      </p>
    </section>
  )
}

export default MemoryLeakExample
