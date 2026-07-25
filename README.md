# Tanish Singh — Portfolio

A premium, dark-themed, glassmorphism personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, GSAP, and Lenis smooth scroll.

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion, GSAP
- **Smooth Scroll:** Lenis
- **Icons:** Lucide React, React Icons
- **Contact Form:** EmailJS
- **Routing:** React Router (for the 404 page)
- **Deployment:** Vercel-ready

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

To build for production:

```bash
npm run build
npm run preview
```

## Editing Content

All portfolio content — name, roles, about copy, skills, projects,
education, achievements, coding profiles, and contact info — lives in a
single file:

```
src/data/portfolioData.js
```

Edit that file to update the entire site without touching any component.

## Setting Up the Contact Form (EmailJS)

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. Create an Email Service and an Email Template.
3. Copy your **Service ID**, **Template ID**, and **Public Key** into
   `emailjsConfig` at the bottom of `src/data/portfolioData.js`.

## Replacing Placeholder Assets

See `public/assets/README.md` for the list of files to swap in (resume PDF,
OG image, project screenshots).

## Folder Structure

```
src/
  components/
    layout/      → Navbar, Footer, Loader, CustomCursor, ScrollProgress, ErrorBoundary
    ui/          → GlassCard, SectionHeading, MagneticButton, AuroraBackground
    sections/    → Hero, About, Skills, Projects, Education,
                   Achievements, CodingProfiles, Contact
  pages/         → NotFound (404)
  hooks/         → useScrollSpy, useCounterAnimation, useMousePosition, useSmoothScroll
  utils/         → scrollTo
  animations/    → variants.js (shared Framer Motion variants)
  data/          → portfolioData.js (all site content)
```

## Deploying to Vercel

```bash
npm i -g vercel
vercel
```

Or connect the GitHub repo directly in the Vercel dashboard — `vercel.json`
is already configured for SPA routing.

## Accessibility & Performance Notes

- Respects `prefers-reduced-motion` (disables Lenis smoothing and shortens
  animation durations).
- Keyboard-navigable nav, project modal, and contact form with visible focus
  states and a skip-to-content link.
- Below-the-fold sections are lazy-loaded via `React.lazy` + `Suspense` to
  keep the initial bundle small.
- Semantic HTML and ARIA labels throughout (nav, buttons, form fields).
