import { motion } from 'framer-motion'
import { Trophy, Code, Award, GitBranch } from 'lucide-react'
import { achievements } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { fadeUp } from '../../animations/variants'

const typeIcons = {
  Hackathon: Trophy,
  'Open Source': GitBranch,
  'Coding Competition': Code,
  Coding: Code,
  Certificate: Award,
  Certification: Award,
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Achievements"
          title="Recognition earned along the way"
          description="Certifications and competitive programming milestones."
        />

        <div className="relative pl-8">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-accent" />
          {achievements.map((ach, i) => {
            const Icon = typeIcons[ach.type] || Trophy
            return (
              <motion.div
                key={ach.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="relative mb-8 last:mb-0"
              >
                <span className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-base border-2 border-accent-400 shadow-glow-cyan" />
                <GlassCard hoverGlow={false} className="flex items-start gap-4 !p-6">
                  <div className="p-2.5 rounded-xl bg-primary/15 text-primary-400 shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-display font-semibold">{ach.title}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-accent-400 font-mono uppercase">
                        {ach.type}
                      </span>
                    </div>
                    <p className="text-white/50 text-xs mb-2">{ach.organization} · {ach.date}</p>
                    <p className="text-white/60 text-sm leading-relaxed">{ach.description}</p>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
