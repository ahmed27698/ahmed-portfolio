import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, Lightbulb, Atom, Rocket, Wrench, Briefcase, type LucideIcon } from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  graduation: GraduationCap,
  lightbulb: Lightbulb,
  atom: Atom,
  rocket: Rocket,
  wrench: Wrench,
  briefcase: Briefcase,
}

interface TimelineItem {
  year: string
  title: string
  description: string
  icon: string
}

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })
  const isLeft = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 60px 1fr',
        alignItems: 'center',
        marginBottom: '32px',
      }}
      className="timeline-row"
    >
      {/* Left content or empty */}
      <div style={{ textAlign: isLeft ? 'right' : 'left' }}>
        {isLeft && (
          <div style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: '16px', padding: '24px',
            marginRight: '24px',
          }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: '700', marginBottom: '6px', fontFamily: 'monospace' }}>
              {item.year}
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text)', marginBottom: '10px' }}>
              {item.title}
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {item.description}
            </p>
          </div>
        )}
      </div>

      {/* Center icon */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        <motion.div
          whileHover={{ scale: 1.2 }}
          style={{
            width: '52px', height: '52px', borderRadius: '50%',
            background: 'var(--surface)', border: '2px solid var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1,
            boxShadow: '0 0 20px var(--glow)',
          }}
        >
          {(() => { const Icon = iconMap[item.icon]; return Icon ? <Icon size={22} color="var(--accent)" /> : null })()}
        </motion.div>
      </div>

      {/* Right content or empty */}
      <div>
        {!isLeft && (
          <div style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: '16px', padding: '24px',
            marginLeft: '24px',
          }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: '700', marginBottom: '6px', fontFamily: 'monospace' }}>
              {item.year}
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text)', marginBottom: '10px' }}>
              {item.title}
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {item.description}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

function MobileTimelineCard({ item }: { item: TimelineItem }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          width: '44px', height: '44px', borderRadius: '50%', flexShrink: 0,
          background: 'var(--surface)', border: '2px solid var(--accent)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {(() => { const Icon = iconMap[item.icon]; return Icon ? <Icon size={19} color="var(--accent)" /> : null })()}
        </div>
        <div style={{ width: '2px', flex: 1, background: 'var(--border)', marginTop: '8px' }} />
      </div>
      <div style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: '12px', padding: '18px', flex: 1, marginBottom: '8px',
      }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: '700', marginBottom: '4px', fontFamily: 'monospace' }}>
          {item.year}
        </div>
        <h3 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text)', marginBottom: '8px' }}>
          {item.title}
        </h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          {item.description}
        </p>
      </div>
    </motion.div>
  )
}

export default function Timeline() {
  const { t } = useTranslation()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const [titleRef, titleInView] = useInView({ threshold: 0.3, triggerOnce: true })

  const items: TimelineItem[] = t('timeline.items', { returnObjects: true }) as TimelineItem[]

  return (
    <section id="timeline" ref={ref} style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {/* Section header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <div style={{
            display: 'inline-block', background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '100px', padding: '4px 16px', marginBottom: '20px',
            fontSize: '0.8rem', color: 'var(--accent)', fontWeight: '600', letterSpacing: '0.05em',
          }}>
            JOURNEY
          </div>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800',
            letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: '16px',
          }}>
            {t('timeline.title')}
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', lineHeight: '1.7' }}>
            {t('timeline.subtitle')}
          </p>
        </motion.div>

        {/* Desktop timeline */}
        <div className="hidden md:block" style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: '50%', top: 0, bottom: 0,
            width: '2px', background: 'var(--border)', transform: 'translateX(-50%)',
          }}>
            <motion.div
              style={{
                width: '100%', height: lineHeight,
                background: 'linear-gradient(to bottom, var(--accent), var(--accent-hover))',
              }}
            />
          </div>
          {items.map((item, i) => (
            <TimelineCard key={i} item={item} index={i} />
          ))}
        </div>

        {/* Mobile timeline */}
        <div className="md:hidden">
          {items.map((item, i) => (
            <MobileTimelineCard key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
