
export function calculateAcceleration(force, mass) {
  return force / mass
}

export function calculateVelocity(
  initialVelocity,
  acceleration,
  time
) {
  return initialVelocity + acceleration * time
}

export function calculatePosition(
  initialPosition,
  initialVelocity,
  acceleration,
  time
) {
  return (
    initialPosition +
    initialVelocity * time +
    0.5 * acceleration * time ** 2
  )
}
