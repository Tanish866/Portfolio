import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * A button that subtly follows the cursor within its bounds (magnetic effect),
 * and gracefully does nothing extra for keyboard/touch users.
 */
export default function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  as,
  type = 'button',
  ...props
}) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setPos({ x: x * 0.3, y: y * 0.3 })
  }

  const handleMouseLeave = () => setPos({ x: 0, y: 0 })

  const baseClasses =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-medium text-sm sm:text-base transition-colors duration-300 focus-visible:outline-accent'

  const variants = {
    primary:
      'bg-gradient-to-r from-primary to-secondary text-white shadow-glow hover:shadow-[0_0_50px_rgba(168,85,247,0.55)]',
    outline: 'glass text-white hover:bg-white/10',
    ghost: 'text-white/80 hover:text-white',
  }

  const Component = as || (href ? 'a' : 'button')

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 12, mass: 0.5 }}
      className="inline-block"
    >
      <Component
        href={href}
        type={!href ? type : undefined}
        onClick={onClick}
        className={`${baseClasses} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  )
}
