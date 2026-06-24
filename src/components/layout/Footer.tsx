import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Heart } from 'lucide-react'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer style={{
      padding: '40px 24px',
      borderTop: '1px solid var(--border)',
      background: 'var(--bg)',
    }}>
      <div style={{
        maxWidth: '1100px', margin: '0 auto',
        display: 'flex', flexWrap: 'wrap', alignItems: 'center',
        justifyContent: 'space-between', gap: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '28px', height: '28px', borderRadius: '8px',
            background: 'var(--accent)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontWeight: '800', fontSize: '13px', color: '#fff',
          }}>A</div>
          <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text)' }}>Ahmed Samir</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <span>{t('footer.built')}</span>
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart size={14} fill="var(--accent)" color="var(--accent)" />
          </motion.span>
        </div>

        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          © {year} Ahmed Samir · {t('footer.rights')}
        </div>
      </div>
    </footer>
  )
}
