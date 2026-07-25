import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUp, Code2 } from 'lucide-react'
import { SiLeetcode } from 'react-icons/si'
import { navLinks, personalInfo, socialLinks } from '../../data/portfolioData'
import { scrollToSection } from '../../utils/scrollTo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 mt-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="font-display text-xl font-semibold gradient-text mb-3 flex items-center gap-2">
            <Code2 size={20} className="text-accent-400" />
            {personalInfo.firstName}.dev
          </div>
          <p className="text-white/50 text-sm leading-relaxed max-w-xs">
            Building fast, accessible products with intent — one clean commit at a time.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-medium text-white/80 mb-4 tracking-wide uppercase">Quick Links</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-white/50">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => scrollToSection(link.href)}
                  className="hover:text-accent-400 transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-medium text-white/80 mb-4 tracking-wide uppercase">Connect</h3>
          <div className="flex items-center gap-3">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="glass p-3 rounded-full hover:text-accent-400 hover:-translate-y-1 transition-all duration-300"
            >
              <Github size={18} />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="glass p-3 rounded-full hover:text-accent-400 hover:-translate-y-1 transition-all duration-300"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={socialLinks.leetcode}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LeetCode"
              className="glass p-3 rounded-full hover:text-accent-400 hover:-translate-y-1 transition-all duration-300"
            >
              <SiLeetcode size={16} />
            </a>
            <a
              href={socialLinks.email}
              aria-label="Email"
              className="glass p-3 rounded-full hover:text-accent-400 hover:-translate-y-1 transition-all duration-300"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-6xl mx-auto text-xs text-white/40">
        <p>© {year} {personalInfo.name}. All rights reserved.</p>
        <motion.button
          onClick={() => scrollToSection('#home')}
          whileHover={{ y: -3 }}
          className="glass px-4 py-2 rounded-full flex items-center gap-2 hover:text-accent-400 transition-colors"
          aria-label="Back to top"
        >
          Back to top <ArrowUp size={14} />
        </motion.button>
      </div>
    </footer>
  )
}
