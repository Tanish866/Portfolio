# Tanish Singh — Portfolio

A premium, dark-themed, glassmorphism personal portfolio built with React, Vite, and Tailwind CSS — featuring an interactive terminal-style hero widget, smooth scroll animations, and a fully data-driven content structure.

🔗 **Live Site:** [tanish-singh-portfolio.vercel.app](https://tanish-singh-portfolio.vercel.app)

---

## Tech Stack

| Category | Tools |
|---|---|
| **Framework** | React 18 + Vite |
| **Styling** | Tailwind CSS |
| **Animation** | Framer Motion |
| **Icons** | Lucide React, React Icons |
| **Contact Form** | EmailJS |
| **Routing** | React Router (404 page) |
| **Deployment** | Vercel (via GitHub Actions CI/CD) |

---

## Features

- Interactive terminal widget in the Hero section — animated `whoami` / `tech_stack` / `achievements` boot sequence pulled live from portfolio data
- Dark glassmorphism UI with aurora background, gradient borders, and glow effects
- Fully responsive — mobile, tablet, and desktop
- Custom cursor, scroll progress bar, and page loader
- Project cards with tilt-on-hover, screenshot thumbnails, and a detail modal
- Working contact form via EmailJS with validation and success/error states
- Lazy-loaded sections for a lean initial bundle
- Keyboard-navigable, ARIA-labeled, respects `prefers-reduced-motion`
- SEO meta tags, Open Graph tags, and a custom favicon

---

## Screenshots

> Replace the placeholders below with real screenshots once you have them —
> just add image files under `public/assets/screenshots/` and update the
> paths here.

| Hero | Projects |
|---|---|
| ![Hero section screenshot](public/assets/screenshots/hero.png) | ![Projects section screenshot](public/assets/screenshots/projects.png) |

| Skills | Contact |
|---|---|
| ![Skills section screenshot](public/assets/screenshots/skills.png) | ![Contact section screenshot](public/assets/screenshots/contact.png) |

---

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

**Build for production:**
```bash
npm run build
npm run preview
```

---

## Editing Content

All portfolio content — name, roles, about copy, skills, projects, education, achievements, coding profiles, and contact info — lives in a single file:

```
src/data/portfolioData.js
```

Edit that file to update the entire site without touching any component.

---

## Setting Up the Contact Form (EmailJS)

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. Create an Email Service and an Email Template.
3. Copy your **Service ID**, **Template ID**, and **Public Key** into `emailjsConfig` at the bottom of `src/data/portfolioData.js`.

---

## Replacing Placeholder Assets

See `public/assets/README.md` for the full list. In short:

| File | Used for |
|---|---|
| `public/resume.pdf` | Navbar / Hero "Download Resume" buttons |
| `public/assets/avatar-placeholder.png` | About section photo |
| `public/assets/projects/*.png` | Project card thumbnails |
| `public/og-image.png` | Social share preview (Open Graph) |

Each has a graceful fallback (icon placeholder) if the file isn't present yet, so the site never breaks — it just shows a placeholder until you add the real file.

---

## Folder Structure

```
src/
  components/
    layout/      → Navbar, Footer, Loader, CustomCursor, ScrollProgress, ErrorBoundary
    ui/          → GlassCard, SectionHeading, MagneticButton, AuroraBackground
    sections/    → Hero, About, Skills, Projects, Education, Achievements,
                   CodingProfiles, Contact
  pages/         → NotFound (404)
  hooks/         → useScrollSpy, useCounterAnimation, useMousePosition, useSmoothScroll
  utils/         → scrollTo
  animations/    → variants.js (shared Framer Motion variants)
  data/          → portfolioData.js (all site content)
```

---

## Deployment (CI/CD via GitHub Actions → Vercel)

This project auto-deploys to Vercel on every push to `main` via GitHub Actions (`.github/workflows/deploy.yml`).

### One-time setup

1. **Link the project locally:**
   ```bash
   npm i -g vercel
   vercel link
   ```
2. **Get your project IDs:**
   ```bash
   cat .vercel/project.json
   ```
3. **Create a Vercel access token** at [vercel.com/account/tokens](https://vercel.com/account/tokens), scoped to your **team** (not an individual project).
4. **Add GitHub repository secrets** (`Settings → Secrets and variables → Actions`):
   | Secret | Value |
   |---|---|
   | `VERCEL_TOKEN` | your access token |
   | `VERCEL_ORG_ID` | `orgId` from `.vercel/project.json` |
   | `VERCEL_PROJECT_ID` | `projectId` from `.vercel/project.json` |

### After setup

Every push to `main` triggers the workflow automatically:
```bash
git push origin main
```

Check the **Actions** tab on GitHub to monitor the build/deploy status.

### Manual deploy (alternative)

```bash
vercel --prod
```

---

## Roadmap

- [ ] Add real project screenshots (currently AI-generated mockups)
- [ ] Add real professional headshot to About section
- [ ] Add work experience section once available
- [ ] Add a blog / writing section
- [ ] Add dark/light theme toggle

---

## Accessibility & Performance Notes

- Respects `prefers-reduced-motion` (shortens/disables animation durations)
- Keyboard-navigable nav, project modal, and contact form with visible focus states and a skip-to-content link
- Below-the-fold sections are lazy-loaded via `React.lazy` + `Suspense`
- Semantic HTML and ARIA labels throughout (nav, buttons, form fields)

---

## Contributing

This is a personal portfolio project, so it's not really structured for outside
contributions — but if you spot a bug or have a suggestion, feel free to open
an issue:

1. Fork the repo
2. Create a branch: `git checkout -b fix/something`
3. Commit your changes: `git commit -m "fix: description of the fix"`
4. Push and open a Pull Request

---

## Author

**Tanish Singh**

- Email: [tanishsingh866@gmail.com](mailto:tanishsingh866@gmail.com)
- LinkedIn: [tanish-singh](https://www.linkedin.com/in/tanish-singh-818a46323/)
- GitHub: [@Tanish866](https://github.com/Tanish866)
- LeetCode: [singh866](https://leetcode.com/u/singh866/)

---

## License

This project is personal portfolio source code, shared publicly for
reference. You're welcome to use the code structure and patterns for your
own portfolio, but please don't reuse the personal content (name, projects,
bio, resume) as your own.