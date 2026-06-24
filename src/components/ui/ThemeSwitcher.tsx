import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Palette, X, Check, Sparkles } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { Theme } from '../../types/themes'

function ThemePreviewCard({ theme, isActive, onClick }: { theme: Theme; isActive: boolean; onClick: () => void }) {
  
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      style={{
        background: theme.preview.bg,
        border: `2px solid ${isActive ? theme.preview.accent : 'transparent'}`,
        borderRadius: '16px', padding: '16px', cursor: 'pointer',
        textAlign: 'left', position: 'relative', overflow: 'hidden',
        boxShadow: isActive ? `0 0 20px ${theme.preview.accent}50` : 'none',
        transition: 'all 0.2s',
        width: '100%',
      }}
    >
      {/* Mini UI preview */}
      <div style={{ marginBottom: '12px' }}>
        {/* Simulated header bar */}
        <div style={{
          height: '4px', borderRadius: '2px', marginBottom: '6px',
          background: `linear-gradient(to right, ${theme.preview.accent}, ${theme.preview.surface})`,
          width: '60%',
        }} />
        <div style={{ display: 'flex', gap: '4px', marginBottom: '6px' }}>
          {[40, 28, 52].map((w, i) => (
            <div key={i} style={{
              height: '3px', borderRadius: '2px',
              background: i === 0 ? theme.preview.accent : theme.preview.surface,
              width: `${w}%`, opacity: 0.7,
            }} />
          ))}
        </div>
        <div style={{
          height: '24px', borderRadius: '6px',
          background: theme.preview.surface, width: '80%',
          border: `1px solid ${theme.preview.accent}30`,
        }} />
      </div>

      {/* Theme info */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: theme.preview.text }}>
              {theme.name}
            </span>
          </div>
          <div style={{ fontSize: '0.7rem', color: theme.preview.text, opacity: 0.5 }}>
            {theme.description}
          </div>
        </div>
        {isActive && (
          <div style={{
            width: '22px', height: '22px', borderRadius: '50%',
            background: theme.preview.accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Check size={12} color="#fff" />
          </div>
        )}
      </div>
    </motion.button>
  )
}

export default function ThemeSwitcher() {
  const { t } = useTranslation()
  const { themeId, setTheme, allThemes } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Floating trigger button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(true)}
        style={{
          position: 'fixed', bottom: '32px', right: '32px', zIndex: 200,
          width: '52px', height: '52px', borderRadius: '50%',
          background: 'var(--accent)', border: 'none',
          cursor: 'pointer', display: 'flex', alignItems: 'center',
          justifyContent: 'center', color: '#fff',
          boxShadow: '0 8px 32px var(--glow)',
        }}
        aria-label="Open theme switcher"
      >
        <Palette size={22} />
      </motion.button>

      {/* Panel overlay */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              style={{
                position: 'fixed', inset: 0, zIndex: 300,
                background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
              }}
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              style={{
                position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 400,
                width: '340px', maxWidth: '100vw',
                background: 'var(--surface)', borderLeft: '1px solid var(--border)',
                overflowY: 'auto', padding: '0',
              }}
            >
              {/* Panel header */}
              <div style={{
                padding: '24px', borderBottom: '1px solid var(--border)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                position: 'sticky', top: 0, background: 'var(--surface)', zIndex: 1,
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                    <Palette size={18} color="var(--accent)" />
                    <span style={{ fontWeight: '800', fontSize: '1.1rem', color: 'var(--text)' }}>
                      {t('theme.title')}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {allThemes.length} premium themes
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setOpen(false)}
                  style={{
                    background: 'var(--card)', border: '1px solid var(--border)',
                    borderRadius: '8px', padding: '8px', cursor: 'pointer',
                    color: 'var(--text-secondary)', display: 'flex', alignItems: 'center',
                  }}
                >
                  <X size={16} />
                </motion.button>
              </div>

              {/* Theme grid */}
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {allThemes.map(theme => (
                  <ThemePreviewCard
                    key={theme.id}
                    theme={theme}
                    isActive={themeId === theme.id}
                    onClick={() => { setTheme(theme.id); }}
                  />
                ))}
              </div>

              <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: '1.6' }}>
                  Theme preference is saved automatically <Sparkles size={11} style={{ display: 'inline', verticalAlign: 'middle', color: 'var(--accent)' }} />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
