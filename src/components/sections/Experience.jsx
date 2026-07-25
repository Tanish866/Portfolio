import { motion } from 'framer-motion'
import { Briefcase, MapPin } from 'lucide-react'
import { experience } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { fadeUp, slideLeft, slideRight } from '../../animations/variants'

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked and what I built there"
        />

        <div className="relative pl-10 sm:pl-0">
          <div className="absolute left-4 sm:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-accent sm:-translate-x-1/2" />

          {experience.map((item, i) => {
            const isEven = i % 2 === 0
            return (
              <motion.div
                key={item.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className={`relative mb-12 last:mb-0 sm:w-1/2 ${
                  isEven ? 'sm:pr-10 sm:text-right sm:ml-0' : 'sm:pl-10 sm:ml-auto'
                }`}
              >
                <span
                  className={`absolute top-1 left-[-1.65rem] sm:left-auto ${
                    isEven ? 'sm:-right-2' : 'sm:-left-2'
                  } w-4 h-4 rounded-full bg-base border-2 border-primary-400 shadow-glow`}
                />
                <motion.div variants={isEven ? slideLeft : slideRight}>
                  <GlassCard hoverGlow className={isEven ? 'sm:text-right' : ''}>
                    <div className="flex items-center gap-2 mb-1 text-accent-400 text-xs font-mono uppercase tracking-wide sm:justify-end">
                      <Briefcase size={13} />
                      {item.duration}
                    </div>
                    <h3 className="font-display font-semibold text-lg">{item.role}</h3>
                    <p className="text-white/50 text-sm mb-3">{item.company}</p>
                    <p className="text-white/60 text-sm leading-relaxed mb-3">{item.description}</p>
                    <ul className={`space-y-1.5 mb-4 ${isEven ? 'sm:ml-auto' : ''}`}>
                      {item.highlights.map((h) => (
                        <li key={h} className="text-xs text-white/55 flex gap-2 sm:flex-row-reverse">
                          <span className="text-accent-400 mt-0.5">▹</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className={`flex flex-wrap gap-1.5 ${isEven ? 'sm:justify-end' : ''}`}>
                      {item.tech.map((t) => (
                        <span key={t} className="text-[11px] px-2 py-1 rounded-md bg-white/[0.04] text-white/50">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className={`flex items-center gap-1.5 mt-3 text-xs text-white/40 ${isEven ? 'sm:justify-end' : ''}`}>
                      <MapPin size={12} /> {item.location}
                    </div>
                  </GlassCard>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
