import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import AuroraBackground from '../components/ui/AuroraBackground'
import MagneticButton from '../components/ui/MagneticButton'

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <AuroraBackground />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center"
      >
        <h1 className="font-display text-7xl sm:text-9xl font-bold gradient-text mb-4">404</h1>
        <p className="text-white/60 text-lg mb-8">
          This page doesn&apos;t exist — but the rest of the site does.
        </p>
        <MagneticButton as={Link} to="/" variant="primary">
          <Home size={18} /> Back to Home
        </MagneticButton>
      </motion.div>
    </div>
  )
}
