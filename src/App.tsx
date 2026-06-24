import { useEffect } from 'react'
import { motion, useScroll } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import Timeline from './components/sections/Timeline'
import WhyMe from './components/sections/WhyMe'
import TechStack from './components/sections/TechStack'
import Projects from './components/sections/Projects'
import AiAssistant from './components/sections/AiAssistant'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'
import ThemeSwitcher from './components/ui/ThemeSwitcher'
import CustomCursor from './components/ui/CustomCursor'
import PageLoader from './components/ui/PageLoader'

function PortfolioApp() {
  const { i18n } = useTranslation()
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.setAttribute('dir', dir)
    document.documentElement.setAttribute('lang', i18n.language)
  }, [i18n.language])

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      <PageLoader />
      <CustomCursor />

      {/* Scroll progress bar */}
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0, right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, var(--accent), var(--accent-hover))',
          scaleX: scrollYProgress,
          transformOrigin: '0%',
          zIndex: 9997,
          boxShadow: '0 0 12px var(--glow)',
        }}
      />

      <Navbar />
      <main>
        <Hero />
        <Timeline />
        <WhyMe />
        <TechStack />
        <Projects />
        <AiAssistant />
        <Contact />
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  )
}
