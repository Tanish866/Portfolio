import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, X, Layers } from 'lucide-react'
import { projects } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { fadeUp, staggerContainer } from '../../animations/variants'

function useTilt() {
  const [style, setStyle] = useState({})

  const onMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientY - rect.top - rect.height / 2) / 18
    const y = (e.clientX - rect.left - rect.width / 2) / -18
    setStyle({ transform: `perspective(800px) rotateX(${x}deg) rotateY(${y}deg)` })
  }

  const onMouseLeave = () => setStyle({ transform: 'perspective(800px) rotateX(0deg) rotateY(0deg)' })

  return { style, onMouseMove, onMouseLeave }
}

function ProjectCard({ project, index, onOpen }) {
  const { style, onMouseMove, onMouseLeave } = useTilt()
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ ...style, transition: 'transform 0.2s ease-out' }}
    >
      <GlassCard className="h-full flex flex-col group cursor-pointer" onClick={() => onOpen(project)}>
        <div className="relative aspect-video rounded-xl overflow-hidden mb-5 bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
          {imgFailed ? (
            <Layers size={36} className="text-white/20 group-hover:text-accent-400/60 transition-colors duration-300" />
          ) : (
            <img
              src={project.image}
              alt={project.name}
              onError={() => setImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-base/60 to-transparent" />
        </div>

        <div className="flex items-center gap-2 mb-2 flex-wrap">
          {project.tags.map((tag) => (
            <span key={tag} className="text-[10px] uppercase tracking-wide px-2.5 py-1 rounded-full bg-white/5 text-accent-400 font-mono">
              {tag}
            </span>
          ))}
        </div>

        <h3 className="font-display font-semibold text-lg mb-2 group-hover:gradient-text transition-all">
          {project.name}
        </h3>
        <p className="text-white/55 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.slice(0, 4).map((t) => (
            <span key={t} className="text-[11px] px-2 py-1 rounded-md bg-white/[0.04] text-white/50">
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs text-white/60 hover:text-accent-400 transition-colors"
          >
            <Github size={14} /> Code
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-xs text-white/60 hover:text-accent-400 transition-colors"
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation()
              onOpen(project)
            }}
            className="ml-auto text-xs text-primary-400 hover:text-secondary-400 transition-colors"
          >
            View Details →
          </button>
        </div>
      </GlassCard>
    </motion.div>
  )
}

function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="glass-strong rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 relative shadow-glow"
        >
          <button
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-5 right-5 glass p-2 rounded-full hover:text-accent-400"
          >
            <X size={18} />
          </button>

          <h3 className="font-display text-2xl font-semibold gradient-text mb-2">{project.name}</h3>
          <p className="text-white/60 mb-6">{project.description}</p>

          <h4 className="text-sm uppercase tracking-wide text-accent-400 font-mono mb-3">Key Features</h4>
          <ul className="space-y-2 mb-6">
            {project.features.map((feat) => (
              <li key={feat} className="text-sm text-white/70 flex gap-2">
                <span className="text-primary-400 mt-1">▹</span> {feat}
              </li>
            ))}
          </ul>

          <h4 className="text-sm uppercase tracking-wide text-accent-400 font-mono mb-3">Tech Stack</h4>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.techStack.map((t) => (
              <span key={t} className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-white/70">
                {t}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-2 glass px-5 py-2.5 rounded-full text-sm hover:text-accent-400"
            >
              <Github size={16} /> View Code
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary px-5 py-2.5 rounded-full text-sm shadow-glow"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="relative py-28 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built, end to end"
          description="A mix of full stack products, backend systems, and open-source tools — each solving a real problem."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onOpen={setSelected} />
          ))}
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}