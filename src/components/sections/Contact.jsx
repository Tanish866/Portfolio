import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react'
import { contactInfo, emailjsConfig } from '../../data/portfolioData'
import SectionHeading from '../ui/SectionHeading'
import GlassCard from '../ui/GlassCard'
import MagneticButton from '../ui/MagneticButton'
import {  slideLeft, slideRight } from '../../animations/variants'

const contactCards = [
  { icon: Mail, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { icon: Phone, label: 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Location', value: contactInfo.location, href: null },
]

function validate(fields) {
  const errors = {}
  if (!fields.name.trim()) errors.name = 'Please enter your name.'
  if (!fields.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!fields.subject.trim()) errors.subject = 'Please add a subject.'
  if (!fields.message.trim()) errors.message = 'Please write a message.'
  return errors
}

export default function Contact() {
  const formRef = useRef(null)
  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setFields((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(fields)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('sending')
    try {
      // Configure emailjsConfig in src/data/portfolioData.js with your EmailJS credentials.
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        fields,
        emailjsConfig.publicKey
      )
      setStatus('success')
      setFields({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      console.error('EmailJS send failed:', err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative py-28 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great together"
          description="Have a role, project, or idea in mind? I'd love to hear about it."
        />

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact cards */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-2 grid grid-cols-1 gap-4 content-start"
          >
            {contactCards.map(({ icon: Icon, label, value, href }) => {
              const Component = href ? 'a' : 'div'
              return (
                <Component
                  key={label}
                  href={href || undefined}
                  target={href?.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer noopener"
                  className="glass rounded-xl p-4 hover:shadow-glow transition-shadow duration-300"
                >
                  <Icon size={18} className="text-accent-400 mb-2" />
                  <p className="text-xs text-white/40 mb-0.5">{label}</p>
                  <p className="text-sm text-white/80 break-words">{value}</p>
                </Component>
              )
            })}
          </motion.div>

          {/* Form */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-3"
          >
            <GlassCard hoverGlow={false} className="relative overflow-hidden">
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-10 glass-strong flex flex-col items-center justify-center gap-3 text-center p-8"
                  >
                    <CheckCircle2 size={40} className="text-accent-400" />
                    <p className="font-display text-lg font-semibold">Message sent!</p>
                    <p className="text-white/60 text-sm">Thanks for reaching out — I&apos;ll reply soon.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid sm:grid-cols-2 gap-5">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="block text-xs text-white/50 mb-2">Name</label>
                  <input
                    id="name"
                    name="name"
                    value={fields.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className="w-full glass rounded-xl px-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-accent-400"
                    placeholder="Your name"
                  />
                  {errors.name && <p id="name-error" className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="email" className="block text-xs text-white/50 mb-2">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={fields.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className="w-full glass rounded-xl px-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-accent-400"
                    placeholder="you@example.com"
                  />
                  {errors.email && <p id="email-error" className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="subject" className="block text-xs text-white/50 mb-2">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    value={fields.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    className="w-full glass rounded-xl px-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-accent-400"
                    placeholder="What's this about?"
                  />
                  {errors.subject && <p id="subject-error" className="text-red-400 text-xs mt-1.5">{errors.subject}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-xs text-white/50 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={fields.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className="w-full glass rounded-xl px-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-accent-400 resize-none"
                    placeholder="Tell me a bit about the opportunity or project..."
                  />
                  {errors.message && <p id="message-error" className="text-red-400 text-xs mt-1.5">{errors.message}</p>}
                </div>

                <div className="sm:col-span-2">
                  <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto" disabled={status === 'sending'}>
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={18} className="animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} /> Send Message
                      </>
                    )}
                  </MagneticButton>
                  {status === 'error' && (
                    <p className="text-red-400 text-xs mt-3">
                      Something went wrong sending your message. Please try again, or email me directly.
                    </p>
                  )}
                </div>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
