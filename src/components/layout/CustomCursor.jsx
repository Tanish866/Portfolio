import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [isPointer, setIsPointer] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springConfig = { damping: 25, stiffness: 300, mass: 0.4 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches
    setIsTouch(isTouchDevice)
    if (isTouchDevice) return undefined

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)
      if (!isVisible) setIsVisible(true)

      const target = e.target
      setIsPointer(Boolean(target.closest('a, button, [role="button"], input, textarea')))
    }

    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [cursorX, cursorY, isVisible])

  if (isTouch) return null

  return (
    <motion.div
      className="fixed top-0 left-0 z-[100] pointer-events-none hidden md:block"
      style={{ x, y, opacity: isVisible ? 1 : 0 }}
    >
      <motion.div
        animate={{ scale: isPointer ? 1.8 : 1 }}
        transition={{ duration: 0.2 }}
        className="w-8 h-8 rounded-full border border-accent/60 bg-primary/10 backdrop-blur-sm"
        style={{ boxShadow: '0 0 20px rgba(124,58,237,0.5)' }}
      />
    </motion.div>
  )
}
