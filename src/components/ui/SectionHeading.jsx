import { motion } from 'framer-motion'
import { fadeUp } from '../../animations/variants'

export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'

  return (
    <motion.div
      className={`flex flex-col gap-4 max-w-2xl mb-14 ${alignClass}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={fadeUp}
    >
      {eyebrow && (
        <span className="font-mono text-xs tracking-[0.25em] uppercase text-accent-400 border border-accent/30 rounded-full px-4 py-1.5 glass">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
        <span className="gradient-text">{title}</span>
      </h2>
      {description && (
        <p className="text-white/60 text-base sm:text-lg leading-relaxed">{description}</p>
      )}
    </motion.div>
  )
}
