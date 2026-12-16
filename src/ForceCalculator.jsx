
import { useState } from 'react'

function ForceCalculator() {
  const [mass, setMass] = useState(10)
  const [force, setForce] = useState(20)

  const acceleration = force / mass

  return (
    <section>
        <h1>Interactive Physics Lab</h1>
      <h2>Newton's Second Law</h2>

      <p>Mass: {mass} kg</p>

      <input
        type="range"
        min="1"
        max="20"
        value={mass}
        onChange={(event) => setMass(Number(event.target.value))}
        aria-label="Mass in kilograms"
      />

      <p>Net force: {force} N</p>

      <input
        type="range"
        min="0"
        max="100"
        value={force}
        onChange={(event) => setForce(Number(event.target.value))}
        aria-label="Net force in newtons"
      />

      <h3>
        Acceleration: {acceleration.toFixed(3)} m/s²
      </h3>
    </section>
  )
}

export default ForceCalculator
