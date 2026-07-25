import { useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, GraduationCap, Target, Sparkles } from 'lucide-react'
import { aboutMe, personalInfo } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import useCounterAnimation from '../../hooks/useCounterAnimation'
import { fadeUp, slideRight, staggerContainer } from '../../animations/variants'

const journeyItems = [
  { icon: Compass, title: 'The Journey', text: aboutMe.journey },
  { icon: GraduationCap, title: 'Current Focus', text: aboutMe.currentFocus },
  { icon: Target, title: 'Career Goals', text: aboutMe.careerGoals },
]

function StatCard({ stat, index }) {
  const { ref, count } = useCounterAnimation(stat.value)
  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={fadeUp}
      className="glass rounded-2xl p-5 text-center"
    >
      <p className="font-display text-3xl sm:text-4xl font-semibold gradient-text">
        {count}
        {stat.suffix}
      </p>
      <p className="text-white/50 text-xs sm:text-sm mt-1">{stat.label}</p>
    </motion.div>
  )
}

export default function About() {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <section id="about" className="relative py-28 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="About Me"
          title="A developer who cares about the whole product"
          description={aboutMe.introduction}
        />

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Image / identity block */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-2 relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl glass-strong overflow-hidden shadow-card">
              {imgFailed ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-accent/20" />
                  <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary to-accent p-[3px] relative">
                    <div className="w-full h-full rounded-full bg-surface flex items-center justify-center font-display text-5xl">
                      TS
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <img
                    src={personalInfo.avatarUrl}
                    alt={personalInfo.name}
                    onError={() => setImgFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-base/70 via-transparent to-primary/10" />
                </>
              )}
              <div className="absolute bottom-5 left-5 right-5 glass rounded-xl px-4 py-3 flex items-center gap-2">
                <Sparkles size={16} className="text-accent-400" />
                <p className="text-xs text-white/70">{personalInfo.location}</p>
              </div>
            </div>

            {/* Stats grid */}
            <motion.div
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="grid grid-cols-2 gap-3 mt-6"
            >
              {aboutMe.stats.map((stat, i) => (
                <StatCard key={stat.label} stat={stat} index={i} />
              ))}
            </motion.div>
          </motion.div>

          {/* Timeline */}
          <div className="lg:col-span-3 relative pl-8">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-accent" />
            {journeyItems.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="relative mb-10 last:mb-0"
              >
                <span className="absolute -left-8 top-1 w-4 h-4 rounded-full bg-base border-2 border-accent-400 shadow-glow-cyan" />
                <GlassCard hoverGlow={false} className="!p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/15 text-primary-400">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-display font-semibold text-lg">{title}</h3>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed">{text}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}