import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SiGithub, SiLeetcode, SiCodeforces, SiGeeksforgeeks, SiCodechef, SiHackerrank } from 'react-icons/si'
import { codingProfiles, socialLinks } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import { fadeUp, staggerContainer } from '../../animations/variants'

const platformIcons = {
  GitHub: SiGithub,
  LeetCode: SiLeetcode,
  Codeforces: SiCodeforces,
  GeeksforGeeks: SiGeeksforgeeks,
  CodeChef: SiCodechef,
  HackerRank: SiHackerrank,
}

export default function CodingProfiles() {
  return (
    <section id="coding-profiles" className="relative py-28 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Coding Profiles"
          title="Where I practice and compete"
          description="Consistency compounds — here's where I've been putting in the reps."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {codingProfiles.map((profile, i) => {
            const Icon = platformIcons[profile.platform]
            return (
              <motion.a
                key={profile.platform}
                custom={i}
                variants={fadeUp}
                href={profile.url(socialLinks)}
                target="_blank"
                rel="noreferrer noopener"
                whileHover={{ y: -6 }}
                className="block"
              >
                <GlassCard className="h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-white/5 text-accent-400">
                      <Icon size={22} />
                    </div>
                    <ArrowUpRight size={16} className="text-white/30 group-hover:text-white" />
                  </div>
                  <h3 className="font-display font-semibold mb-0.5">{profile.platform}</h3>
                  <p className="text-white/50 text-sm">{profile.username}</p>
                  {profile.stats && (
                    <p className="text-white/40 text-xs mt-3">{profile.stats}</p>
                  )}
                </GlassCard>
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
