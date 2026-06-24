import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [visible, setVisible] = useState(false)
  const [clicking, setClicking] = useState(false)
  const [onLink, setOnLink] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 180, damping: 24 })
  const ringY = useSpring(y, { stiffness: 180, damping: 24 })

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const leave = () => setVisible(false)
    const down = () => setClicking(true)
    const up = () => setClicking(false)
    const over = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button')) setOnLink(true)
    }
    const out = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button')) setOnLink(false)
    }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)

    document.body.style.cursor = 'none'

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
      document.body.style.cursor = ''
    }
  }, [x, y])

  if (!visible) return null

  const ringSize = onLink ? 54 : clicking ? 22 : 40

  return (
    <>
      {/* Outer circle — spring-lagged, glowing ring */}
      <motion.div
        style={{
          position: 'fixed', left: ringX, top: ringY,
          x: '-50%', y: '-50%',
          borderRadius: '50%',
          border: '1.5px solid var(--accent)',
          boxShadow: '0 0 10px var(--glow)',
          pointerEvents: 'none', zIndex: 99998,
        }}
        animate={{
          width: ringSize, height: ringSize,
          opacity: clicking ? 1 : onLink ? 0.85 : 0.7,
        }}
        transition={{ width: { duration: 0.18 }, height: { duration: 0.18 } }}
      />
      {/* Inner dot — instant follow */}
      <motion.div
        style={{
          position: 'fixed', left: x, top: y,
          x: '-50%', y: '-50%',
          borderRadius: '50%',
          background: 'var(--accent)',
          boxShadow: '0 0 16px var(--glow)',
          pointerEvents: 'none', zIndex: 99999,
        }}
        animate={{ width: clicking ? 10 : onLink ? 8 : 5, height: clicking ? 10 : onLink ? 8 : 5 }}
        transition={{ duration: 0.08 }}
      />
    </>
  )
}
