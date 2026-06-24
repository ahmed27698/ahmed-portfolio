import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Menu, X, Globe, Sun, Moon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const languages = [
  { code: 'en', label: 'EN', full: 'English' },
  { code: 'ar', label: 'ع', full: 'العربية' },
  { code: 'es', label: 'ES', full: 'Español' },
]

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const { colorMode, toggleColorMode } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { key: 'about', href: '#why' },
    { key: 'skills', href: '#stack' },
    { key: 'projects', href: '#projects' },
    { key: 'contact', href: '#contact' },
  ]

  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? 'var(--surface)' : 'transparent',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
            {/* Logo */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}
              onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            >
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: '800', fontSize: '16px', color: '#fff',
              }}>A</div>
              <span style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--text)', letterSpacing: '-0.02em' }}>
                Ahmed Samir
              </span>
            </motion.a>

            {/* Desktop Nav */}
            <div style={{ alignItems: 'center', gap: '4px' }} className="hidden md:flex">
              {navLinks.map(link => (
                <motion.button
                  key={link.key}
                  onClick={() => scrollTo(link.href)}
                  onHoverStart={() => setHoveredLink(link.key)}
                  onHoverEnd={() => setHoveredLink(null)}
                  style={{
                    position: 'relative',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: hoveredLink === link.key ? 'var(--accent)' : 'var(--text-secondary)',
                    fontSize: '0.9rem', fontWeight: '500',
                    padding: '8px 16px', borderRadius: '8px',
                    transition: 'color 0.2s',
                  }}
                >
                  {hoveredLink === link.key && (
                    <motion.span
                      layoutId="nav-hover-bg"
                      style={{
                        position: 'absolute', inset: 0, borderRadius: '8px',
                        background: 'var(--surface)',
                        zIndex: -1,
                      }}
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                  {t(`nav.${link.key}`)}
                </motion.button>
              ))}

              {/* Language */}
              <div style={{ position: 'relative' }}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setLangOpen(v => !v)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    borderRadius: '8px', padding: '6px 12px', cursor: 'pointer',
                    color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '500',
                  }}
                >
                  <Globe size={14} />
                  {languages.find(l => l.code === i18n.language)?.label || 'EN'}
                </motion.button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      style={{
                        position: 'absolute', top: '110%', right: 0,
                        background: 'var(--surface)', border: '1px solid var(--border)',
                        borderRadius: '12px', overflow: 'hidden', minWidth: '120px',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                      }}
                    >
                      {languages.map(lang => (
                        <button
                          key={lang.code}
                          onClick={() => { i18n.changeLanguage(lang.code); setLangOpen(false) }}
                          style={{
                            width: '100%', padding: '10px 16px', textAlign: 'left',
                            background: i18n.language === lang.code ? 'var(--accent-muted)' : 'transparent',
                            border: 'none', cursor: 'pointer', color: 'var(--text)',
                            fontSize: '0.875rem', fontWeight: '500',
                            transition: 'background 0.15s',
                          }}
                          onMouseEnter={e => { (e.target as HTMLElement).style.background = 'var(--surface-hover)' }}
                          onMouseLeave={e => { (e.target as HTMLElement).style.background = i18n.language === lang.code ? 'var(--accent-muted)' : 'transparent' }}
                        >
                          {lang.full}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Hire Me CTA */}
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 20px var(--glow)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('#contact')}
                style={{
                  background: 'var(--accent)', color: '#fff', border: 'none',
                  borderRadius: '8px', padding: '8px 18px', fontWeight: '600',
                  fontSize: '0.875rem', cursor: 'pointer',
                }}
              >
                {t('nav.hire')}
              </motion.button>
            </div>

            {/* Mobile toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen(v => !v)}
              style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: '8px', padding: '8px', cursor: 'pointer',
                color: 'var(--text)', alignItems: 'center',
              }}
              className="md:hidden flex items-center justify-end"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed', top: '64px', left: 0, right: 0, zIndex: 99,
              background: 'var(--surface)', borderBottom: '1px solid var(--border)',
              padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '8px',
            }}
            className="md:hidden"
          >
            {navLinks.map(link => (
              <button
                key={link.key}
                onClick={() => scrollTo(link.href)}
                style={{
                  background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer',
                  color: 'var(--text)', fontSize: '1rem', fontWeight: '500',
                  padding: '12px 16px', borderRadius: '8px',
                }}
              >
                {t(`nav.${link.key}`)}
              </button>
            ))}
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              {languages.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => { i18n.changeLanguage(lang.code); setMobileOpen(false) }}
                  style={{
                    padding: '8px 16px', borderRadius: '8px',
                    background: i18n.language === lang.code ? 'var(--accent)' : 'var(--card)',
                    color: i18n.language === lang.code ? '#fff' : 'var(--text)',
                    border: '1px solid var(--border)', cursor: 'pointer', fontWeight: '600',
                    fontSize: '0.85rem',
                  }}
                >
                  {lang.label}
                </button>
              ))}
              <button
                onClick={toggleColorMode}
                style={{
                  padding: '8px', borderRadius: '8px', background: 'var(--card)',
                  border: '1px solid var(--border)', cursor: 'pointer', color: 'var(--text)',
                  display: 'flex', alignItems: 'center',
                }}
              >
                {colorMode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
