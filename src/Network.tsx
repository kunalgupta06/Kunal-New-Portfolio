import { useEffect, useRef, useState } from 'react'
import { Move3d, Pause, Play, RotateCcw } from 'lucide-react'

type Point = { x: number, y: number, z: number, layer: number, id: number }
const layers: Point[][] = []
let id = 0
// Each layer occupies a vertical plane. The illustration is schematic, with no research data.
for (const [layer, rows] of [4, 6, 8, 7, 5, 3].entries()) {
  const points = []
  const columns = [1, 2, 3, 2, 2, 1][layer]
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows; r++) {
      points.push({x: (layer - 2.5) * 116, y: (r - (rows - 1) / 2) * 52,
        z: (c - (columns - 1) / 2) * 62, layer, id: id++})
    }
  }
  layers.push(points)
}
const nodes = layers.flat()
const edges = nodes.flatMap(a => (layers[a.layer + 1] ?? [])
  .filter(b => Math.abs(a.z - b.z) < 74 && (Math.abs(a.y - b.y) < 148 || (a.id * 17 + b.id) % 7 === 0))
  .map(b => ({ a: a.id, b: b.id, phase: ((a.id * 37 + b.id * 19) % 101) / 101 })))

const neutral = () => ({ yaw: -.52, pitch: .39, time: 0 })
const clamp = (v: number) => Math.max(-1.3, Math.min(1.3, v))

function draw(ctx: CanvasRenderingContext2D, angle: ReturnType<typeof neutral>, dark: boolean) {
  const {width, height} = ctx.canvas
  ctx.clearRect(0, 0, width, height)
  const scale = Math.min(width / 606, height / 492)
  ctx.setTransform(scale, 0, 0, scale, width / 2, height / 2)
  const t = angle.time
  const yaw = angle.yaw + .1 * Math.sin(t * .32)
  const pitch = angle.pitch + .075 * Math.sin(t * .42)
  const cos = Math.cos(yaw), sin = Math.sin(yaw)
  const cp = Math.cos(pitch), sp = Math.sin(pitch)
  const projected = nodes.map(p => {
    const x = p.x * cos + p.z * sin
    const z = p.z * cos - p.x * sin
    const depth = p.y * sp + z * cp
    const zoom = 1340 / (1340 - depth)
    const hue = 204 + p.layer * 8
    return { x: x * zoom - 13, y: (p.y * cp - z * sp) * zoom + 1, depth, zoom, hue, layer: p.layer }
  })
  // Keep the outermost nodes inside the canvas even at steep viewing angles.
  const fit = projected.reduce((factor, point) => Math.min(factor,
    282 / Math.abs(point.x), 222 / Math.abs(point.y)), 1)
  ctx.scale(fit, fit)
  ctx.lineWidth = dark ? .9 : .85
  // Short pulses travel from the inputs towards the outputs.
  for (const edge of edges) {
    const a = projected[edge.a], b = projected[edge.b]
    const progress = (t * .75 + 6 - a.layer) % 6
    const active = edge.phase < .125 && progress < 1
    ctx.strokeStyle = 'hsla(' + a.hue + ', 92%,' + (dark ? '69%,' : '55%,') +
      (active ? .72 : (.12 + edge.phase * .24) * (a.zoom + b.zoom - 1)) + ')'
    ctx.beginPath()
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(b.x, b.y)
    ctx.stroke()
    if (active) {
      const x = a.x + (b.x - a.x) * progress
      const y = a.y + (b.y - a.y) * progress
      ctx.beginPath()
      ctx.arc(x, y, 2.4, 0, 2 * Math.PI)
      ctx.fillStyle = dark ? '#e5fbff' : '#3784ff'
      ctx.fill()
    }
  }
  for (const p of projected.sort((a,b) => a.depth - b.depth)) {
    const {x,y,hue,zoom} = p
    const flash = Math.max(0, 1 - ((t * .75 + 6 - p.layer) % 6) * 2)
    const radius = (6.3 + flash * 1.5) * zoom * zoom
    const glow = ctx.createRadialGradient(x,y,0,x,y,radius*3)
    glow.addColorStop(0, 'hsla(' + hue + ',100%,60%,' + ((dark ? .68 : .36) + flash * .3) + ')')
    glow.addColorStop(1, 'hsla(' + hue + ',100%,60%,0)')
    ctx.fillStyle = glow
    ctx.fillRect(x-radius*3,y-radius*3,radius*6,radius*6)
    const ball = ctx.createRadialGradient(x-radius*.3,y-radius*.38,0,x,y,radius)
    ball.addColorStop(0, 'hsl(' + (hue-10) + ',100%,' + (dark ? 98 : 89) + '%)')
    ball.addColorStop(.4, 'hsl(' + hue + ',100%,' + (dark ? 78 : 66) + '%)')
    ball.addColorStop(1, 'hsl(' + (hue+8) + ',90%,' + (dark ? 60 : 45) + '%)')
    ctx.fillStyle = ball
    ctx.beginPath()
    ctx.arc(x,y,radius,0,Math.PI*2)
    ctx.fill()
  }
  ctx.resetTransform()
}

export default function Network() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const angle = useRef(neutral())
  const drag = useRef<{x:number,y:number} | null>(null)
  const paint = useRef(() => {})
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const stop = () => { if (motion.matches) setPaused(true) }
    motion.addEventListener('change', stop)
    return () => motion.removeEventListener('change', stop)
  }, [])
  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')
    if (!ctx) return
    let frame = 0, last = 0, visible = false
    const scheme = matchMedia('(prefers-color-scheme: dark)')
    const render = () => {
      const theme = document.documentElement.dataset.theme
      draw(ctx, angle.current, theme === 'dark' || (theme !== 'light' && scheme.matches))
    }
    paint.current = render
    function tick(now: number) {
      if (now - last >= 32) {
        if (!drag.current) angle.current.time += Math.min(60, now - last) / 1000
        render()
        last = now
      }
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      cancelAnimationFrame(frame)
      if (visible && !paused && !document.hidden) frame = requestAnimationFrame(tick)
    }
    const size = new ResizeObserver(() => {
      const ratio = Math.min(2, devicePixelRatio)
      el.width = Math.round(el.clientWidth * ratio)
      el.height = Math.round(el.clientHeight * ratio)
      render()
    })
    size.observe(el)
    const inView = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    inView.observe(el)
    const theme = new MutationObserver(render)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    scheme.addEventListener('change', render)
    document.addEventListener('visibilitychange', sync)
    return () => {
      size.disconnect()
      theme.disconnect()
      inView.disconnect()
      scheme.removeEventListener('change', render)
      document.removeEventListener('visibilitychange', sync)
      cancelAnimationFrame(frame)
    }
  }, [paused])
  function rotate(dx: number, dy: number) {
    angle.current.yaw += dx
    angle.current.pitch = clamp(angle.current.pitch - dy)
    paint.current()
  }
  function reset() {
    angle.current = neutral()
    paint.current()
  }
  return <figure className="network" aria-label="Interactive neural network">
    <canvas ref={canvas} tabIndex={0} role="img"
      aria-label="Illustration of a six-layer neural network. Drag or use arrow keys to rotate. Press Home to reset."
      onPointerDown={e => {
        if (!e.isPrimary) return
        e.currentTarget.setPointerCapture(e.pointerId)
        drag.current = {x: e.clientX, y: e.clientY}
      }}
      onPointerMove={e => {
        if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return
        rotate((e.clientX - drag.current.x)*.009, (e.clientY - drag.current.y)*.008)
        drag.current = {x: e.clientX, y: e.clientY}
      }}
      onLostPointerCapture={() => { drag.current = null }}
      onKeyDown={e => {
        if (e.key === 'Home') reset()
        else if (e.key === 'ArrowLeft') rotate(-.12, 0)
        else if (e.key === 'ArrowRight') rotate(.12, 0)
        else if (e.key === 'ArrowUp') rotate(0, -.12)
        else if (e.key === 'ArrowDown') rotate(0, .12)
        else return
        e.preventDefault()
      }}>Six connected layers of neurons</canvas>
    <figcaption className="flex items-center justify-center">
      <Move3d size={16}/>Drag to rotate
      <button className="icon" title={paused ? 'Play' : 'Pause'} aria-label={paused ? 'Play animation' : 'Pause animation'}
        onClick={() => setPaused(!paused)}>{paused ? <Play size={15}/> : <Pause size={15}/>}</button>
      <button className="icon" aria-label="Reset view" title="Reset view" onClick={reset}><RotateCcw size={15}/></button>
    </figcaption>
  </figure>
}

