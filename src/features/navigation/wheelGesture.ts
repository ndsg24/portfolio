// Pixel wheels include trackpad jitter and inertia. Line and page wheels already report discrete steps.
const threshold = 32
const idleMs = 160

export function createWheelGesture() {
  let previousTime = -Infinity
  let previousSize = 0
  let distance = 0
  let consumed = 0
  let stepTime = -Infinity

  return (event: WheelEvent, horizontal: boolean, blocked: boolean, destination: boolean) => {
    const delta = horizontal ? event.deltaX : event.deltaY
    const direction = Math.sign(delta)
    const size = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? Math.abs(delta) : threshold
    const now = performance.now()

    // A fresh push can start before the last few pixels of momentum have expired.
    const renewed = consumed !== 0 && now - stepTime > 280 && previousSize < 8 && size >= 16
    if (now - previousTime >= idleMs || renewed) {
      consumed = 0
      distance = 0
    }
    previousTime = now
    previousSize = size

    if (blocked) {
      consumed = direction
      distance = 0
      return 'absorb'
    }
    if (!destination) {
      // Do not turn the tail of a card's native scroll into a section change.
      if (!horizontal) consumed = direction
      distance = 0
      return 'native'
    }
    if (consumed === direction) {
      distance = 0
      return 'absorb'
    }
    if (Math.sign(distance) !== direction) distance = 0
    distance += size * direction
    if (Math.abs(distance) < threshold) return 'absorb'
    consumed = direction
    stepTime = now
    distance = 0
    return 'step'
  }
}
