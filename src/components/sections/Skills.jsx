import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Server, Wrench, Brain } from 'lucide-react'
import { skillCategories } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { fadeUp, staggerContainer, scaleIn } from '../../animations/variants'

const categoryIcons = {
  'Frontend Development': Code2,
  'Backend & Databases': Server,
  'Programming & Computer Science': Brain,
  'Tools, DevOps & Practices': Wrench,
}

function SkillBadge({ skill }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      variants={scaleIn}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4, scale: 1.06 }}
      className="relative"
    >
      <span className="gradient-border inline-block text-xs sm:text-sm px-3.5 py-2 rounded-full bg-white/[0.03] text-white/80 hover:text-white hover:shadow-glow transition-shadow duration-300 cursor-default">
        {skill}
      </span>
      {hovered && (
        <motion.span
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] px-2 py-1 rounded-md bg-surface border border-white/10 text-accent-400 font-mono z-10"
        >
          {skill}
        </motion.span>
      )}
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Skills"
          title="A well-rounded, production-focused toolkit"
          description="From interface to infrastructure — the technologies I reach for to ship reliable software."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, i) => {
            const Icon = categoryIcons[category.title] || Code2
            return (
              <motion.div
                key={category.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <GlassCard className="h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/25 to-accent/20 text-accent-400">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-display font-semibold text-lg">{category.title}</h3>
                  </div>
                  <motion.div
                    variants={staggerContainer(0.03)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex flex-wrap gap-2.5"
                  >
                    {category.skills.map((skill) => (
                      <SkillBadge key={skill} skill={skill} />
                    ))}
                  </motion.div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
