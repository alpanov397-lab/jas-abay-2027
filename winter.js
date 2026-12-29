// One canvas, one animation loop: snow, gold dust, seal glints. All timing is in elapsed seconds.
const sky = document.getElementById('snow'), g = sky.getContext('2d')
const { sin, cos, min, max, random: rand } = Math, tau = 2 * Math.PI
const quiet = matchMedia('(prefers-reduced-motion: reduce)')
const between = (a, b) => a + rand() * (b - a)
const smooth = t => (t = min(1, max(0, t)), t * t * (3 - 2 * t))

// Six sixfold patterns. Every arm is the same drawing turned by 60°, its branches mirrored about the arm.
function crystal(k, size) {
  const a = document.createElement('canvas'); a.width = a.height = size
  const b = a.getContext('2d'); b.scale(size / 128, size / 128); b.translate(64, 64)
  const halo = b.createRadialGradient(0, 0, 0, 0, 0, 63)
  halo.addColorStop(0, '#e6faff4a'); halo.addColorStop(1, '#a6dbff00')
  b.fillStyle = halo; b.fillRect(-64, -64, 128, 128)
  b.strokeStyle = '#f1fbff'; b.lineCap = b.lineJoin = 'round'; b.lineWidth = size < 128 ? 4.6 : 3.2
  b.beginPath()
  const line = (x, y, u, v) => { b.moveTo(x, y); b.lineTo(u, v) }
  for (let i = 0; i < 6; i++) {
    b.rotate(tau / 6); line(0, 0, 56, 0)
    for (const d of [-1, 1]) {
      line(12, 0, 18, 10.392 * d)
      if (k % 2) { line(20, 0, 32, 8 * d); line(32, 8 * d, 43, 0) } else line(23, 0, 35, 13 * d)
      line(36, 0, 48, (k % 3 === 0 ? 15 : 10) * d)
      if (k > 1) line(45, 0, 52, 6 * d)
      if (k === 4) line(19, 0, 25, 14.43 * d)
    }
  }
  b.stroke(); b.fillStyle = 'white'
  for (let i = 0; i < 6; i++) { b.rotate(tau / 6); b.beginPath(); b.arc(56, 0, k % 2 ? 3.6 : 2.2, 0, tau); b.fill() }
  return a
}
const shapes = Array.from({ length: 6 }, (_, k) => ({ big: crystal(k, 128), small: crystal(k, 48) }))

let W = 0, H = 0, flakes = [], glints = [], dust = [], aura = null, arcs = null, calm = [], calmAt = -1
let clock = rand() * 100, last = 0, frame = 0

// Three depths. size = diameter in px, fall = terminal speed in px/s, lag = seconds needed to follow the wind.
const layers = [
  { size: [1.3, 3.4], fall: [15, 27], lag: .22, wind: .55, flutter: 2 },
  { size: [8, 16], fall: [30, 46], lag: .55, wind: .85, flutter: 13 },
  { size: [20, 36], fall: [52, 82], lag: 1.05, wind: 1.2, flutter: 26 }]
function spawn(z, y) {
  const l = layers[z], q = rand()
  return { z, x: rand() * (W + 120) - 60, y, vx: 0, r: (l.size[0] + q * (l.size[1] - l.size[0])) / 2,
    fall: l.fall[0] + (q * .7 + rand() * .3) * (l.fall[1] - l.fall[0]),       // bigger falls faster
    tilt: rand() * tau, rock: between(.7, 1.5), axis: rand() * tau, turn: rand() * tau, spin: between(-.5, .5),
    glow: between(.6, .95), art: shapes[Math.floor(rand() * 6)] }
}
function wind(x, y, t) {                                                       // a slow breeze, gusts that swell and die, small eddies
  const gust = max(0, sin(t * .23) + .55 * sin(t * .61 + 1.7) - .25)
  return 7 * sin(t * .13 + .6) + 24 * gust * gust * sin(t * .047) +
    9 * sin(x * .0061 - t * .52 + 2 * sin(y * .0043 + t * .19)) + 5 * sin(y * .0127 + t * .83)
}
function resize() {
  const w = innerWidth, h = innerHeight, d = min(devicePixelRatio || 1, 2), keep = w === W && flakes.length
  W = w; H = h; sky.width = w * d; sky.height = h * d; g.setTransform(d, 0, 0, d, 0, 0)
  if (!keep) {                                                                 // a collapsing mobile address bar must not restart the snowfall
    const n = min(330, max(110, Math.round(w * h / 2700)))
    flakes = Array.from({ length: n }, (_, i) => spawn(i % 15 === 0 ? 2 : i % 4 === 1 ? 1 : 0, rand() * (h + 80) - 40))
  }
  calmAt = -1; if (quiet.matches) still()
}
// Flakes dissolve near text and controls instead of crossing them.
function readCalm() {
  calmAt = clock
  calm = [...document.querySelectorAll('section:not(.leave) [data-calm]')].map(e => {
    const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom, +e.dataset.calm]
  }).filter(b => b[3] > 0 && b[1] < H)
}
function veil(x, y, r) {
  let a = 1
  for (const [l, t, q, b, low] of calm) {
    const d = Math.hypot(max(l - x, 0, x - q), max(t - y, 0, y - b)) - r
    if (d < 34) a = min(a, low + (1 - low) * smooth(d / 34))
  }
  return a
}
function flake(f) {
  const a = f.glow * veil(f.x, f.y, f.z ? f.r : 0); if (a < .02) return
  if (!f.z) { g.globalAlpha = a * .85; g.fillStyle = '#f4faff'; g.beginPath(); g.arc(f.x, f.y, f.r, 0, tau); g.fill(); return }
  const open = .34 + .66 * Math.abs(cos(f.tilt)), s = f.r * 2                  // a tilted plate seen edge-on gets narrow
  g.save(); g.globalAlpha = a * (.72 + .28 * open); g.translate(f.x, f.y); g.rotate(f.axis); g.scale(open, 1); g.rotate(f.turn)
  g.drawImage(f.z > 1 ? f.art.big : f.art.small, -f.r, -f.r, s, s); g.restore()
}
function fall(f, dt) {
  const l = layers[f.z]
  f.tilt += f.rock * dt * (1 + .012 * Math.abs(f.vx))
  const target = wind(f.x, f.y, clock) * l.wind + l.flutter * sin(f.tilt)      // the plate glides towards its lower edge
  f.vx += (target - f.vx) * (1 - Math.exp(-dt / l.lag))
  f.x += f.vx * dt; f.y += f.fall * (1 - .2 * cos(2 * f.tilt)) * dt            // flat side down means more drag
  f.turn += (f.spin + f.vx * .009) * dt; f.axis += .12 * f.spin * dt
  if (f.y > H + 40) Object.assign(f, spawn(f.z, -40))
  if (f.x > W + 60) f.x = -59; else if (f.x < -60) f.x = W + 59
}
function star(c, x, y, r, turn, a, color) {
  c.save(); c.globalAlpha = a; c.fillStyle = color; c.translate(x, y); c.rotate(turn); c.beginPath()
  for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .2 : r; c.lineTo(q * cos(i * tau / 8), q * sin(i * tau / 8)) }
  c.fill(); c.restore()
}
function sparkle(el) {
  if (quiet.matches) return
  const b = el.getBoundingClientRect()
  glints = Array.from({ length: 38 }, (_, i) => ({ x: b.left + b.width / 2, y: b.top + b.height / 2, t: 0, p: i * 2.39996, v: between(70, 210), r: between(3, 8), life: between(.55, 1.05) }))
}
function drawDust(dt) {
  if (!aura || !aura.isConnected) { dust = []; return }
  const b = aura.getBoundingClientRect(), place = () => ({ u: between(-.12, 1.12), v: between(0, 1.15) })
  while (dust.length < 30) dust.push({ ...place(), t: -rand() * 4, life: between(2.6, 5), r: between(1.2, 4), p: rand() * tau })
  for (const m of dust) {
    m.t += dt; if (m.t > m.life) Object.assign(m, place(), { t: 0 }); if (m.t < 0) continue
    const x = b.left + m.u * b.width + 9 * sin(m.t * .9 + m.p), y = b.top + m.v * b.height - 13 * m.t
    const over = m.u > .02 && m.u < .98 && m.v > .02 && m.v < .98 ? .4 : 1
    star(g, x, y, m.r * (1 + .3 * sin(m.t * 3 + m.p)), m.p + m.t * .4, sin(Math.PI * m.t / m.life) * .75 * over, '#ffe3a0')
  }
}
// Two ribbons of gold behind the year, once, under 1.5 s.
function celebrate(canvas) {
  if (quiet.matches) return
  canvas.width = 800; canvas.height = 504
  arcs = { canvas, t: -.35, bits: Array.from({ length: 92 }, (_, i) => ({ side: i % 2 ? 1 : -1, d: (i >> 1) / 46 * .5, j: between(-16, 16), r: between(3, 8), p: rand() * tau })) }
}
function drawArcs(dt) {
  if (!arcs) return
  arcs.t += dt; const c = arcs.canvas.getContext('2d'); c.clearRect(0, 0, 800, 504)
  if (arcs.t > 1.45 || !arcs.canvas.isConnected) { arcs = null; return }
  for (const b of arcs.bits) {
    const t = (arcs.t - b.d) / .95; if (t < 0 || t > 1) continue
    const a = -Math.PI / 2 + b.side * (.15 + 2.1 * (1 - (1 - t) ** 2))
    star(c, 400 + (350 + b.j) * cos(a), 262 + (165 + b.j * .7) * sin(a) + 40 * t * t, b.r, b.p + 3 * t, sin(Math.PI * t) * .9, '#ffdc8c')
  }
}
function tick(now) {
  frame = requestAnimationFrame(tick)
  const dt = last ? min(.05, (now - last) / 1000) : 0; last = now; clock += dt
  if (calmAt < 0 || clock - calmAt > .2) readCalm()
  g.clearRect(0, 0, W, H)
  for (const f of flakes) { fall(f, dt); flake(f) }
  drawDust(dt); drawArcs(dt)
  for (const b of glints) {
    b.t += dt; const e = 1 - Math.exp(-4 * b.t), a = 1 - b.t / b.life
    if (a > 0) star(g, b.x + b.v * .55 * e * cos(b.p), b.y + b.v * .55 * e * sin(b.p) - 34 * b.t + 70 * b.t * b.t, b.r, b.p + b.t * 2, a, '#ffdf94')
  }
  glints = glints.filter(b => b.t < b.life); g.globalAlpha = 1
}
function still() { readCalm(); g.clearRect(0, 0, W, H); flakes.forEach(flake); g.globalAlpha = 1 }
function run() {
  cancelAnimationFrame(frame); last = 0
  if (quiet.matches) still(); else if (!document.hidden) frame = requestAnimationFrame(tick)
}
addEventListener('resize', resize); addEventListener('scroll', () => { calmAt = -1; if (quiet.matches) still() }, { passive: true })
document.addEventListener('visibilitychange', run); quiet.addEventListener('change', run)

// Star field, painted once.
{
  const s = document.createElement('canvas'), c = s.getContext('2d'); s.width = 900; s.height = 1300
  for (let i = 0; i < 230; i++) { c.globalAlpha = between(.12, .7); c.fillStyle = i % 9 ? '#dbe9ff' : '#ffe2a6'; c.beginPath(); c.arc(rand() * 900, 1300 * rand() ** 1.4, between(.5, 1.6), 0, tau); c.fill() }
  s.toBlob(b => { if (b) document.querySelector('.sky').style.background = `url(${URL.createObjectURL(b)}) 50% 0/600px auto repeat-x,linear-gradient(#020B35,#07184a 46%,#10265C)` })
}
resize()
