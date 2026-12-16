import {
  calculateAcceleration,
  calculateVelocity,
  calculatePosition
} from '../../physics/forces'
import { useState, useEffect } from 'react'
import CartVisual from './CartVisual'

function ForceCalculator() {
  const [mass, setMass] = useState(10)
  const [force, setForce] = useState(20)

  const [time, setTime] = useState(0)

  const acceleration = calculateAcceleration(force, mass)

  const velocity = calculateVelocity(0, acceleration, time)

  const position = calculatePosition(0, 0, acceleration, time)
  const maxPosition = calculatePosition(0, 0, acceleration, 5)

  const trackLength = Math.max(
    20,
    Math.ceil(maxPosition / 20) * 20
  )
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
  if (!isRunning) return

  let frameId
  let previousTime = null

  function animate(currentTime) {
    if (previousTime !== null) {
      const deltaTime =
        (currentTime - previousTime) / 1000

      setTime((oldTime) =>
        Math.min(oldTime + deltaTime, 5)
      )
    }

    previousTime = currentTime

    frameId = requestAnimationFrame(animate)
  }

  frameId = requestAnimationFrame(animate)

  return () => cancelAnimationFrame(frameId)
  }, [isRunning])

  function toggleSimulation() {
  if (isRunning) {
    setIsRunning(false)
  } else {
    if (time >= 5) {
      setTime(0)
    }

    setIsRunning(true)
  }
  }

  function resetSimulation() {
    setIsRunning(false)
    setTime(0)
  }

    useEffect(() => {
    if (time >= 5 && isRunning) {
      setIsRunning(false)
    }
  }, [time, isRunning])

  return (
    <section>
        <h1>Interactive Physics Lab</h1>
      <h2>Newton's Second Law</h2>

      <CartVisual
      position={position}
      mass={mass}
      trackLength={trackLength}
      />

      <div className="simulation-controls">
        <button
          className="primary-button"
          onClick={toggleSimulation}
        >
          {isRunning ? 'Pause' : time >= 5 ? 'Replay' : time > 0 ? 'Resume' : 'Run'}
        </button>

        <button
          className="secondary-button"
          onClick={resetSimulation}
        >
          Reset
        </button>
      </div>

      <p>Mass: {mass} kg</p>

      <input
        type="range"
        min="1"
        max="20"
        value={mass}
        disabled={isRunning}
        onChange={(event) => {
          setMass(Number(event.target.value))
          setTime(0)
        }}
        aria-label="Mass in kilograms"
      />

      <p>Net force: {force} N</p>

      <input
        type="range"
        min="0"
        max="100"
        value={force}
        disabled={isRunning}
        onChange={(event) => {
          setForce(Number(event.target.value))
          setTime(0)
        }}
        aria-label="Net force in newtons"
      />


        <p>Time: {time.toFixed(1)} s</p>

        <input
        type="range"
        min="0"
        max="5"
        step="0.1"
        value={time}
        disabled={isRunning}
        onChange={(event) => setTime(Number(event.target.value))}
        aria-label="Time in seconds"
        />

        <h3>Velocity: {velocity.toFixed(2)} m/s</h3>

        <h3>Position: {position.toFixed(2)} m</h3>


      <h3>
        Acceleration: {acceleration.toFixed(3)} m/s²
      </h3>
    </section>
  )
}

export default ForceCalculator
