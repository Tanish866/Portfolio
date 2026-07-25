import { motion } from 'framer-motion'
import { GraduationCap, MapPin, CalendarDays } from 'lucide-react'
import { education } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { fadeUp } from '../../animations/variants'

export default function Education() {
  return (
    <section id="education" className="relative py-28 px-6 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <div className="grid sm:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <GlassCard className="h-full">
                <div className="p-2.5 rounded-xl bg-primary/15 text-primary-400 inline-flex mb-4">
                  <GraduationCap size={20} />
                </div>
                <h3 className="font-display font-semibold text-lg mb-1">{edu.institution}</h3>
                <p className="text-white/60 text-sm mb-3">{edu.degree}</p>

                <div className="flex flex-wrap gap-4 text-xs text-white/40 mb-4">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays size={13} /> {edu.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} /> {edu.location}
                  </span>
                </div>

                <ul className="space-y-1.5">
                  {edu.achievements.map((a) => (
                    <li key={a} className="text-xs text-white/55 flex gap-2">
                      <span className="text-accent-400 mt-0.5">▹</span> {a}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
