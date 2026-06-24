import { useRef, useEffect } from 'react'
import { motion, useMotionValue, useAnimationFrame, useSpring, MotionValue } from 'framer-motion'

const REPEL_RADIUS = 90
const REPEL_MAX   = 70

interface ShapeDef {
  id:     number
  phase:  number   // 0–1 start position along the border
  speed:  number   // loops per second
  size:   number   // px
  type:   'diamond' | 'triangle' | 'hexagon' | 'circle' | 'square'
  filled: boolean
}

const SHAPES: ShapeDef[] = [
  { id: 0, phase: 0.00, speed: 0.035, size: 22, type: 'diamond',  filled: true  },
  { id: 1, phase: 0.13, speed: 0.022, size: 16, type: 'circle',   filled: false },
  { id: 2, phase: 0.26, speed: 0.040, size: 20, type: 'triangle', filled: true  },
  { id: 3, phase: 0.39, speed: 0.017, size: 28, type: 'hexagon',  filled: false },
  { id: 4, phase: 0.52, speed: 0.032, size: 14, type: 'square',   filled: true  },
  { id: 5, phase: 0.65, speed: 0.043, size: 20, type: 'diamond',  filled: false },
  { id: 6, phase: 0.78, speed: 0.026, size: 14, type: 'circle',   filled: true  },
  { id: 7, phase: 0.91, speed: 0.037, size: 18, type: 'triangle', filled: false },
]

// Parametric border: t ∈ [0,1) → (x,y) on unit rectangle perimeter
function borderPoint(t: number): { x: number; y: number } {
  const s = ((t % 1) + 1) % 1
  const f = s * 4
  if (f < 1) return { x: f,     y: 0     }
  if (f < 2) return { x: 1,     y: f - 1 }
  if (f < 3) return { x: 3 - f, y: 1     }
  return               { x: 0,     y: 4 - f }
}

// SVG shape using CSS vars for colours (works in modern browsers)
function ShapeIcon({ type, size, filled }: { type: ShapeDef['type']; size: number; filled: boolean }) {
  const fill   = filled ? 'var(--accent)' : 'none'
  const stroke = filled ? 'none'          : 'var(--accent)'
  const sw     = 5

  const common = { fill, stroke, strokeWidth: sw, strokeLinejoin: 'round' as const }

  switch (type) {
    case 'circle':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" style={{ fill, stroke, strokeWidth: sw }} />
        </svg>
      )
    case 'diamond':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <polygon points="50,3 97,50 50,97 3,50" {...common} />
        </svg>
      )
    case 'triangle':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <polygon points="50,4 96,93 4,93" {...common} />
        </svg>
      )
    case 'hexagon':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100">
          <polygon points="25,3 75,3 97,50 75,97 25,97 3,50" {...common} />
        </svg>
      )
    case 'square':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: 'rotate(45deg)' }}>
          <rect x="8" y="8" width="84" height="84" {...common} />
        </svg>
      )
  }
}

// One shape that rides the border and flees the cursor
function ShapeItem({
  def,
  mouseX,
  mouseY,
  containerRef,
}: {
  def: ShapeDef
  mouseX: MotionValue<number>
  mouseY: MotionValue<number>
  containerRef: React.RefObject<HTMLDivElement>
}) {
  const bx = useMotionValue(0)
  const by = useMotionValue(0)
  // spring makes the repulsion snappy but smooth
  const sx = useSpring(bx, { stiffness: 90, damping: 15 })
  const sy = useSpring(by, { stiffness: 90, damping: 15 })

  // cache rect so we don't call getBoundingClientRect every frame
  const rectRef = useRef<DOMRect | null>(null)
  useEffect(() => {
    const update = () => {
      if (containerRef.current) rectRef.current = containerRef.current.getBoundingClientRect()
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [containerRef])

  useAnimationFrame((time) => {
    const rect = rectRef.current
    if (!rect) return

    const pad  = def.size * 1.6
    const w    = rect.width  - pad * 2
    const h    = rect.height - pad * 2

    // base position on border
    const t  = (time * def.speed * 0.001 + def.phase) % 1
    const bp = borderPoint(t)
    const bpx = pad + bp.x * w
    const bpy = pad + bp.y * h

    // cursor relative to container
    const cx = mouseX.get() - rect.left
    const cy = mouseY.get() - rect.top

    const dx   = bpx - cx
    const dy   = bpy - cy
    const dist = Math.hypot(dx, dy)

    let rx = 0, ry = 0
    if (dist < REPEL_RADIUS && dist > 0) {
      const force = (1 - dist / REPEL_RADIUS) ** 2
      rx = (dx / dist) * force * REPEL_MAX
      ry = (dy / dist) * force * REPEL_MAX
    }

    bx.set(bpx + rx - def.size / 2)
    by.set(bpy + ry - def.size / 2)
  })

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        x: sx,
        y: sy,
        width:  def.size,
        height: def.size,
        opacity: def.filled ? 0.9 : 0.6,
        filter:  def.filled ? 'drop-shadow(0 0 6px var(--glow))' : 'none',
        pointerEvents: 'none',
      }}
    >
      <ShapeIcon type={def.type} size={def.size} filled={def.filled} />
    </motion.div>
  )
}

export default function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null)

  // global pixel mouse position — used by every shape
  const mouseX = useMotionValue(-1000)
  const mouseY = useMotionValue(-1000)

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handle)
    return () => window.removeEventListener('mousemove', handle)
  }, [mouseX, mouseY])

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
      style={{ position: 'relative', width: '100%', height: '480px' }}
    >
      {/* Path outline — subtle dashed border showing where shapes travel */}
      <div style={{
        position: 'absolute', inset: 0,
        border: '1px dashed var(--border)',
        borderRadius: '28px',
        opacity: 0.35,
        pointerEvents: 'none',
      }} />

      {/* Decorative centre */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none',
      }}>
        {/* Outer slow ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          style={{
            width: '230px', height: '230px',
            border: '1px dashed var(--border)',
            borderRadius: '50%',
            opacity: 0.3,
          }}
        />
        {/* Inner counter-rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: '186px', height: '186px',
            borderRadius: '50%',
            border: '1.5px solid transparent',
            background: 'linear-gradient(var(--surface), var(--surface)) padding-box, linear-gradient(135deg, var(--accent), transparent, var(--accent)) border-box',
            opacity: 0.6,
          }}
        />
        {/* Glow behind photo */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            width: '160px', height: '160px',
            background: 'radial-gradient(circle, var(--glow), transparent 70%)',
            borderRadius: '50%',
          }}
        />
        {/* Photo */}
        <div style={{
          position: 'absolute',
          width: '150px', height: '150px',
          borderRadius: '50%',
          padding: '3px',
          background: 'linear-gradient(135deg, var(--accent), #6366f1, #8b5cf6)',
          boxShadow: '0 0 40px rgba(59,130,246,0.35), 0 8px 32px rgba(0,0,0,0.4)',
        }}>
          <div style={{
            width: '100%', height: '100%',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid var(--surface)',
          }}>
            <img
              src="/img.jpg"
              alt="Ahmed Samir"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>
        </div>
      </div>

      {SHAPES.map(def => (
        <ShapeItem
          key={def.id}
          def={def}
          mouseX={mouseX}
          mouseY={mouseY}
          containerRef={containerRef}
        />
      ))}
    </motion.div>
  )
}
