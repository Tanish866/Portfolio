import { motion } from 'framer-motion'

/**
 * A reusable glassmorphism card with an optional glow-on-hover border.
 */
export default function GlassCard({
  children,
  className = '',
  hoverGlow = true,
  as: Component = motion.div,
  ...props
}) {
  return (
    <Component
      className={`glass gradient-border relative rounded-2xl p-6 transition-shadow duration-300 ${
        hoverGlow ? 'hover:shadow-glow' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
