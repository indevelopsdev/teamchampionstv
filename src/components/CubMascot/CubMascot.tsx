import { useEffect, useRef } from 'react'
import styles from './CubMascot.module.css'

const COLS = 16
const CUB_ROWS = [
  '   k        k   ',
  '  kdk      kdk  ',
  '   kbbbbbbbbk   ',
  '  kbbbbbbbbbbk  ',
  ' kbbbbbggbbbbbk ',
  ' kbbwebbbbewbbk ',
  ' kpbbbbbbbbbbpk ',
  ' kbbbbbeebbbbbk ',
  '  kbbbbbbbbbbk  ',
  '   kbbbbbbbbk   ',
  '   kddddddddk   ',
  '    kk    kk    ',
]
const ROWS = CUB_ROWS.length

const VOID = '#080B16'
const FROST = '#EEF2FF'
const BLUE = '#2D74FF'
const GOLD = '#FFB323'
const PINK = '#FF2E7C'

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

function toHexByte(n: number): string {
  const clamped = Math.max(0, Math.min(255, Math.round(n)))
  return clamped.toString(16).padStart(2, '0')
}

function mix(a: string, b: string, t: number): string {
  const x = hexToRgb(a)
  const y = hexToRgb(b)
  return `#${toHexByte(x[0] + (y[0] - x[0]) * t)}${toHexByte(x[1] + (y[1] - x[1]) * t)}${toHexByte(x[2] + (y[2] - x[2]) * t)}`
}

const PAL: Record<string, string> = {
  b: BLUE,
  d: mix(BLUE, VOID, 0.45),
  k: mix(VOID, '#000000', 0.55),
  g: GOLD,
  e: mix(VOID, '#000000', 0.3),
  w: FROST,
  p: PINK,
}

function isEyeCell(x: number, y: number) {
  return y === 5 && (x === 4 || x === 5 || x === 10 || x === 11)
}

export function CubMascot() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const cssW = 320
    const cssH = 240
    canvas.style.width = `${cssW}px`
    canvas.style.height = `${cssH}px`
    canvas.width = Math.round(cssW * dpr)
    canvas.height = Math.round(cssH * dpr)
    ctx.scale(dpr, dpr)
    ctx.imageSmoothingEnabled = false

    const cell = Math.floor(Math.min(cssW / COLS, cssH / ROWS))
    const gw = cell * COLS
    const gh = cell * ROWS
    const ox = Math.round((cssW - gw) / 2)
    const oy = Math.round((cssH - gh) / 2)

    const eyeL = { x: ox + 5 * cell, y: oy + 5.5 * cell }
    const eyeR = { x: ox + 11 * cell, y: oy + 5.5 * cell }

    const aim = { x: 0, y: 0 }
    const cur = { x: 0, y: 0 }
    let blink = 1
    let nextBlink = performance.now() + 1800 + Math.random() * 2600

    function onMove(clientX: number, clientY: number) {
      const rect = canvas!.getBoundingClientRect()
      const ccx = rect.left + rect.width / 2
      const ccy = rect.top + rect.height * 0.42
      const dx = clientX - ccx
      const dy = clientY - ccy
      const d = Math.hypot(dx, dy) || 1
      const reach = Math.min(1, d / 260)
      aim.x = (dx / d) * reach
      aim.y = (dy / d) * reach
      const tilt = Math.max(-7, Math.min(7, dx / 40))
      canvas!.style.transform = `rotate(${tilt}deg)`
    }

    const handleMouseMove = (event: MouseEvent) => onMove(event.clientX, event.clientY)
    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (touch) onMove(touch.clientX, touch.clientY)
    }
    const handleMouseLeave = () => {
      aim.x = 0
      aim.y = 0
      canvas!.style.transform = 'rotate(0deg)'
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    function drawEye(center: { x: number; y: number }, offset: { x: number; y: number }, openness: number) {
      const ew = cell * 1.9
      const eh = cell * 1.7 * openness
      ctx!.fillStyle = PAL.w
      ctx!.fillRect(Math.round(center.x - ew / 2), Math.round(center.y - eh / 2), Math.round(ew), Math.round(eh))
      if (openness < 0.35) {
        ctx!.fillStyle = PAL.k
        ctx!.fillRect(Math.round(center.x - ew / 2), Math.round(center.y - cell * 0.16), Math.round(ew), Math.round(cell * 0.32))
        return
      }
      const pr = cell * 1.05
      const px = center.x + offset.x * cell * 0.55
      const py = center.y + offset.y * cell * 0.5
      ctx!.fillStyle = PAL.e
      ctx!.fillRect(Math.round(px - pr / 2), Math.round(py - pr / 2), Math.round(pr), Math.round(pr))
      ctx!.fillStyle = '#FFFFFF'
      ctx!.fillRect(Math.round(px - pr / 2 + cell * 0.12), Math.round(py - pr / 2 + cell * 0.12), Math.round(cell * 0.34), Math.round(cell * 0.34))
    }

    function render() {
      ctx!.clearRect(0, 0, cssW, cssH)
      for (let y = 0; y < ROWS; y++) {
        const line = CUB_ROWS[y]
        for (let x = 0; x < line.length; x++) {
          let ch = line[x]
          if (ch === ' ') continue
          if (isEyeCell(x, y)) ch = 'b'
          const color = PAL[ch]
          if (!color) continue
          ctx!.fillStyle = color
          ctx!.fillRect(ox + x * cell, oy + y * cell, cell, cell)
        }
      }
      drawEye(eyeL, cur, blink)
      drawEye(eyeR, cur, blink)
    }

    let rafId = 0
    function loop(now: number) {
      cur.x += (aim.x - cur.x) * 0.16
      cur.y += (aim.y - cur.y) * 0.16
      if (now > nextBlink) {
        const t = (now - nextBlink) / 150
        blink = t < 0.5 ? 1 - t * 2 : t < 1 ? (t - 0.5) * 2 : 1
        if (t >= 1) {
          blink = 1
          nextBlink = now + 1800 + Math.random() * 3200
        }
      }
      render()
      rafId = requestAnimationFrame(loop)
    }

    render()
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [])

  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.halo} />
      <div className={styles.shadow} />
      <canvas ref={canvasRef} className={styles.canvas} width={320} height={240} />
    </div>
  )
}
