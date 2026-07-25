import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, Download, FolderGit2 } from 'lucide-react'
import { SiLeetcode } from 'react-icons/si'
import { personalInfo, socialLinks, aboutMe, achievements } from '../../data/portfolioData'
import AuroraBackground from '../ui/AuroraBackground'
import MagneticButton from '../ui/MagneticButton'
import { scrollToSection } from '../../utils/scrollTo'

function TypingText({ words }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    const speed = isDeleting ? 40 : 90

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.slice(0, text.length + 1))
        if (text.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1200)
        }
      } else {
        setText(current.slice(0, text.length - 1))
        if (text.length - 1 === 0) {
          setIsDeleting(false)
          setWordIndex((i) => i + 1)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [text, isDeleting, wordIndex, words])

  return (
    <span className="gradient-text">
      {text}
      <span className="inline-block w-[2px] h-[0.9em] bg-accent-400 ml-1 animate-pulse align-middle" />
    </span>
  )
}

export default function Hero() {
  return (
    <>
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden"
    >
      <AuroraBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left side */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-sm text-accent-400 tracking-[0.2em] uppercase mb-4"
          >
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.1] mb-4"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-10 sm:h-12 font-display text-2xl sm:text-3xl font-medium mb-6"
          >
            <TypingText words={personalInfo.roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/60 text-base sm:text-lg leading-relaxed max-w-lg mb-9"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <MagneticButton onClick={() => scrollToSection('#projects')} variant="primary">
              <FolderGit2 size={18} /> View Projects
            </MagneticButton>
            <MagneticButton href={personalInfo.resumeUrl} variant="outline">
              <Download size={18} /> Download Resume
            </MagneticButton>
            <MagneticButton onClick={() => scrollToSection('#contact')} variant="ghost">
              Contact Me
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-3"
          >
            {[
              { icon: Github, href: socialLinks.github, label: 'GitHub' },
              { icon: Linkedin, href: socialLinks.linkedin, label: 'LinkedIn' },
              { icon: SiLeetcode, href: socialLinks.leetcode, label: 'LeetCode' },
              { icon: Mail, href: socialLinks.email, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer noopener"
                aria-label={label}
                className="glass p-3 rounded-full hover:text-accent-400 hover:-translate-y-1 hover:shadow-glow-cyan transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right side — terminal widget */}
        <div className="relative flex justify-center lg:justify-end">
          <TerminalCard />
        </div>
      </div>

      <motion.button
        onClick={() => scrollToSection('#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 glass p-2.5 rounded-full text-white/60 hover:text-white z-10"
        aria-label="Scroll to About section"
      >
        <ArrowDown size={18} />
      </motion.button>
    </section>
    </>
  )
}

function TerminalCard() {
  const stats = aboutMe.stats.reduce((acc, s) => ({ ...acc, [s.label]: `${s.value}${s.suffix}` }), {})
  const techStack = ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Redux Toolkit', 'Git', 'Docker']

  const lines = [
    { prompt: 'whoami', output: [personalInfo.name] },
    { prompt: 'role', output: [personalInfo.roles[0]] },
    { prompt: 'location', output: [`${personalInfo.location}  📍`] },
    { prompt: 'tech_stack', output: [techStack.join(' | ')] },
    { prompt: 'currently_learning', output: ['System Design | DevOps | Cloud Architecture'] },
    {
      prompt: 'achievements',
      output: [
        `✓ ${stats['DSA Problems Solved'] || '500+'} DSA Problems Solved`,
        `✓ ${stats['Projects Completed'] || '10+'} Projects Built`,
        ...achievements.map((a) => `✓ ${a.title}`),
      ],
    },
    { prompt: 'building_something_great.exe', output: ['Initializing...'] },
  ]

  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (visibleCount >= lines.length) return undefined
    const timeout = setTimeout(() => setVisibleCount((c) => c + 1), visibleCount === 0 ? 500 : 550)
    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleCount])

  return (
    <div className="relative w-full max-w-lg ">
      {/* Floating particles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-accent-400/70"
          style={{
            top: `${(i * 37) % 100}%`,
            left: `${(i * 53) % 100}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}

      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-strong rounded-2xl shadow-glow relative overflow-hidden font-mono"
      >
        <div className="absolute -inset-1 bg-gradient-to-br from-primary/40 via-transparent to-accent/30 blur-2xl opacity-50" />

        {/* Title bar */}
        <div className="relative z-10 flex items-center gap-2 px-5 py-3.5 border-b border-white/10 bg-white/[0.03]">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          <span className="mx-auto text-[11px] tracking-wider text-white/40 uppercase">
            {personalInfo.firstName.toLowerCase()}@portfolio:~
          </span>
        </div>

        {/* Terminal body */}
        <div className="relative z-10 p-5 sm:p-6 text-[12px] sm:text-[13px] leading-relaxed">
          {lines.slice(0, visibleCount).map((line) => (
            <motion.div
              key={line.prompt}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-3.5 last:mb-0"
            >
              <p className="flex items-center gap-2 text-accent-400">
                <span className="text-primary-400">&gt;</span>
                {line.prompt}
              </p>
              {line.output.map((out) => (
                <p key={out} className="text-white/75 pl-4">
                  {out}
                </p>
              ))}
            </motion.div>
          ))}

          {visibleCount >= lines.length && (
            <span className="inline-block w-2 h-4 bg-accent-400 ml-4 animate-pulse align-middle" />
          )}
        </div>
      </motion.div>
    </div>
  )
}