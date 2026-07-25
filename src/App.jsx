import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import ErrorBoundary from './components/layout/ErrorBoundary'
import Loader from './components/layout/Loader'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CustomCursor from './components/layout/CustomCursor'
import ScrollProgress from './components/layout/ScrollProgress'
import Hero from './components/sections/Hero'
import useSmoothScroll from './hooks/useSmoothScroll'
import NotFound from './pages/NotFound'

// Below-the-fold sections are lazy loaded for a leaner initial bundle.
const About = lazy(() => import('./components/sections/About'))
const Skills = lazy(() => import('./components/sections/Skills'))
const Projects = lazy(() => import('./components/sections/Projects'))
const Education = lazy(() => import('./components/sections/Education'))
const Achievements = lazy(() => import('./components/sections/Achievements'))
const CodingProfiles = lazy(() => import('./components/sections/CodingProfiles'))
const Contact = lazy(() => import('./components/sections/Contact'))

function SectionFallback() {
  return (
    <div className="py-28 flex justify-center">
      <div className="w-8 h-8 border-2 border-white/10 border-t-accent-400 rounded-full animate-spin" />
    </div>
  )
}

function HomePage() {
  return (
    <>
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <About />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <CodingProfiles />
        <Contact />
      </Suspense>
    </>
  )
}

export default function App() {
  useSmoothScroll()

  return (
    <ErrorBoundary>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <div className="noise-overlay bg-noise" />
      <Loader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="relative">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ErrorBoundary>
  )
}
