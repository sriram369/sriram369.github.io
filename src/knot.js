// Project a tube along a figure eight. Each ring is a unit circle transformed by
// the two vectors perpendicular to the curve's tangent.
const count = 108
const rings = Array.from({ length: count }, (_, i) => {
  const t = i * Math.PI * 2 / count
  const x = 3.3 * Math.cos(t)
  const y = 1.48 * Math.sin(2 * t)
  const z = 1.1 * Math.sin(t)
  const dx = -3.3 * Math.sin(t)
  const dy = 2.96 * Math.cos(2 * t)
  const dz = 1.1 * Math.cos(t)
  const r = Math.hypot(dx, dy)
  const length = Math.hypot(r, dz)
  const radius = 0.88 + 0.18 * Math.cos(2 * t)
  return [
    [-radius * dy / r, radius * dx / r, 0],
    [-radius * dx * dz / (r * length), -radius * dy * dz / (r * length), radius * r / length],
    [x, y, z],
  ]
})

export function project(yaw = 0, pitch = 0) {
  const a = yaw + 0.22
  const b = pitch + 0.21
  const c = -0.21
  const ca = Math.cos(a), sa = Math.sin(a)
  const cb = Math.cos(b), sb = Math.sin(b)
  const cc = Math.cos(c), sc = Math.sin(c)
  return rings.map(ring => {
    const matrix = []
    for (const [x, y, z] of ring) {
      const u = x * ca + z * sa
      const v = y * cb + (x * sa - z * ca) * sb
      matrix.push((u * cc - v * sc).toFixed(4), (u * sc + v * cc).toFixed(4))
    }
    return 'matrix(' + matrix.join(' ') + ')'
  })
}

export function enableKnot(svg) {
  const circles = svg.querySelectorAll('circle')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let x = 0, y = 0, vx = 0, vy = 0, goalX = 0, goalY = 0
  let frame, lastTime

  function render(time) {
    const dt = Math.min(0.032, (time - lastTime) / 1000)
    lastTime = time
    vx += ((goalX - x) * 125 - vx * 16) * dt
    vy += ((goalY - y) * 125 - vy * 16) * dt
    x += vx * dt
    y += vy * dt
    const settled = Math.hypot(x - goalX, y - goalY, vx, vy) < 0.002
    if (settled || reduced.matches) {
      x = goalX
      y = goalY
      vx = vy = 0
    }
    const transforms = project(x, y)
    circles.forEach((circle, i) => circle.setAttribute('transform', transforms[i]))
    frame = settled || reduced.matches ? null : requestAnimationFrame(render)
  }

  function moveTo(horizontal, vertical) {
    goalX = horizontal
    goalY = vertical
    if (!frame) {
      lastTime = performance.now()
      frame = requestAnimationFrame(render)
    }
  }
  function tilt(event) {
    if (reduced.matches) return
    const box = svg.getBoundingClientRect()
    moveTo((event.clientX - box.left) / box.width - 0.5, 0.5 - (event.clientY - box.top) / box.height)
  }
  svg.addEventListener('pointermove', tilt)
  svg.addEventListener('pointerdown', tilt)
  svg.addEventListener('pointerup', () => moveTo(0, 0))
  svg.addEventListener('pointerleave', () => moveTo(0, 0))
  svg.addEventListener('pointercancel', () => moveTo(0, 0))
}
