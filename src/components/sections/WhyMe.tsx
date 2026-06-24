import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { Zap, Layout, Search, Globe, Shield, Code } from 'lucide-react'

const icons = [Zap, Layout, Search, Globe, Shield, Code]

interface Feature {
  title: string
  description: string
}

function FeatureCard({ feature, icon: Icon, index }: { feature: Feature; icon: React.ElementType; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: '20px', padding: '32px', cursor: 'default',
        position: 'relative', overflow: 'hidden',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'
        ;(e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px var(--glow)'
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
        ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
      }}
    >
      {/* Glow corner */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '100px', height: '100px',
        background: 'radial-gradient(circle at top right, var(--glow), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <motion.div
        style={{
          width: '48px', height: '48px', borderRadius: '14px',
          background: 'var(--surface)', border: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: '20px', color: 'var(--accent)',
        }}
        whileHover={{ rotate: 12, scale: 1.15, borderColor: 'var(--accent)' }}
        transition={{ type: 'spring', stiffness: 350, damping: 12 }}
      >
        <Icon size={22} />
      </motion.div>

      <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text)', marginBottom: '10px', letterSpacing: '-0.01em' }}>
        {feature.title}
      </h3>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
        {feature.description}
      </p>
    </motion.div>
  )
}

export default function WhyMe() {
  const { t } = useTranslation()
  const [titleRef, titleInView] = useInView({ threshold: 0.3, triggerOnce: true })

  const features: Feature[] = t('why.features', { returnObjects: true }) as Feature[]

  return (
    <section id="why" style={{ padding: '120px 24px', background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Section header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '72px' }}
        >
          <div style={{
            display: 'inline-block', background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '100px', padding: '4px 16px', marginBottom: '20px',
            fontSize: '0.8rem', color: 'var(--accent)', fontWeight: '600', letterSpacing: '0.05em',
          }}>
            VALUE
          </div>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800',
            letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: '16px',
          }}>
            {t('why.title')}
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', lineHeight: '1.7' }}>
            {t('why.subtitle')}
          </p>
        </motion.div>

        {/* Feature grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
        }}>
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} icon={icons[index]} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
