import { useEffect } from 'react'
import { motion, useMotionValue, useTransform, animate, MotionValue } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { ArrowDown, Download, Linkedin, Mail, Sparkles } from 'lucide-react'
import { SiRefinedgithub, SiWhatsapp, SiUpwork } from "react-icons/si"
import HeroVisual from './HeroVisual'

const floatingOrbs = [
  { size: 300, x: '10%', y: '20%', delay: 0 },
  { size: 200, x: '75%', y: '15%', delay: 1 },
  { size: 150, x: '60%', y: '65%', delay: 2 },
  { size: 100, x: '20%', y: '70%', delay: 0.5 },
]

const stats = [
  { key: 'stat_projects', value: '13+' },
  { key: 'stat_experience', value: '4+' },
  { key: 'stat_technologies', value: '20+' },
]

// Orb that floats + follows mouse with parallax depth
function FloatingOrb({ orb, index, mouseX, mouseY }: {
  orb: typeof floatingOrbs[0]
  index: number
  mouseX: MotionValue<number>
  mouseY: MotionValue<number>
}) {
  const depth = (index + 1) * 0.3
  const px = useTransform(mouseX, [-1, 1], [-40 * depth, 40 * depth])
  const py = useTransform(mouseY, [-1, 1], [-28 * depth, 28 * depth])

  return (
    <motion.div style={{ position: 'absolute', left: orb.x, top: orb.y, x: px, y: py, pointerEvents: 'none', zIndex: 0 }}>
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 8 + index * 2, repeat: Infinity, ease: 'easeInOut', delay: orb.delay }}
        style={{
          width: orb.size, height: orb.size, borderRadius: '50%',
          background: `radial-gradient(circle, var(--glow), transparent 70%)`,
        }}
      />
    </motion.div>
  )
}

// Stat number that counts up from 0 when visible
function StatCounter({ value, inView }: { value: string; inView: boolean }) {
  const num = parseInt(value) || 0
  const suffix = value.slice(String(num).length)
  const count = useMotionValue(0)
  const display = useTransform(count, v => `${Math.round(v)}${suffix}`)

  useEffect(() => {
    if (!inView) return
    const ctrl = animate(count, num, { duration: 2, ease: 'easeOut' })
    return ctrl.stop
  }, [inView, count, num])

  return <motion.span>{display}</motion.span>
}

export default function Hero() {
  const { t } = useTranslation()
  const [statsRef, statsInView] = useInView({ threshold: 0.1, triggerOnce: true })

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 2)
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener('mousemove', handle)
    return () => window.removeEventListener('mousemove', handle)
  }, [mouseX, mouseY])

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } }
  }
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } }
  }

  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', paddingTop: '80px' }}>
      {floatingOrbs.map((orb, i) => (
        <FloatingOrb key={i} orb={orb} index={i} mouseX={mouseX} mouseY={mouseY} />
      ))}

      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(var(--border) 1px, transparent 1px),
          linear-gradient(90deg, var(--border) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        opacity: 0.3,
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1, width: '100%' }}>
        <div className="grid md:grid-cols-2 items-center" style={{ gap: '48px' }}>
        <motion.div variants={container} initial="hidden" animate="show">

          <motion.div variants={item} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '28px' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: '100px', padding: '6px 16px',
            }}>
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e' }}
              />
              <span style={{ fontSize: '0.8rem', fontWeight: '500', color: 'var(--text-secondary)' }}>
                {t('hero.badge')}
              </span>
              <Sparkles size={12} color="var(--accent)" />
            </div>
          </motion.div>

          <motion.div variants={item} style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: '400' }}>
              {t('hero.greeting')}
            </div>
            <h1 style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: '900',
              letterSpacing: '-0.04em', lineHeight: '1',
              background: 'linear-gradient(135deg, var(--text) 0%, var(--text-secondary) 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text', marginBottom: '12px',
            }}>
              {t('hero.name')}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', fontWeight: '700', color: 'var(--accent)' }}>
                {t('hero.title')}
              </span>
              <span style={{ color: 'var(--border)', fontSize: '1.5rem' }}>·</span>
              <span style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', color: 'var(--text-secondary)', fontWeight: '500' }}>
                {t('hero.subtitle')}
              </span>
            </div>
          </motion.div>

          <motion.p variants={item} style={{
            fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'var(--text-secondary)',
            maxWidth: '560px', lineHeight: '1.8', marginBottom: '40px',
          }}>
            {t('hero.description')}
          </motion.p>

          <motion.div variants={item} style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '64px' }}>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px var(--glow)' }}
              whileTap={{ scale: 0.97 }}
              onClick={scrollToProjects}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: 'var(--accent)', color: '#fff', border: 'none',
                borderRadius: '12px', padding: '14px 28px',
                fontWeight: '700', fontSize: '0.95rem', cursor: 'pointer',
              }}
            >
              {t('hero.cta_primary')}
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              >
                <ArrowDown size={16} />
              </motion.span>
            </motion.button>
            <motion.a
              href="/ahmed-samir-cv.pdf"
              download="Ahmed_Samir_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: 'var(--surface)', color: 'var(--text)',
                border: '1px solid var(--border)', borderRadius: '12px',
                padding: '14px 28px', fontWeight: '600', fontSize: '0.95rem',
                cursor: 'pointer', textDecoration: 'none',
              }}
            >
              <Download size={16} />
              {t('hero.cta_secondary')}
            </motion.a>
          </motion.div>

          {/* Stats with count-up */}
          <motion.div
            ref={statsRef}
            variants={item}
            style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '48px' }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
              >
                <div style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: '900', color: 'var(--accent)', lineHeight: '1' }}>
                  <StatCounter value={stat.value} inView={statsInView} />
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500', marginTop: '4px' }}>
                  {t(`hero.${stat.key}`)}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div className="mb-3" variants={item} style={{ display: 'flex', gap: '12px' }}>
            {[
              { icon: SiRefinedgithub, href: 'https://github.com/ahmed27698', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/ahmed-samir-ab5566223/', label: 'LinkedIn' },
              { icon: Mail, href: 'https://mail.google.com/?view=cm&fs=1&to=ahmedsamir7685@gmail.com', label: 'Email' },
              { icon: SiWhatsapp, href: 'https://wa.me/201226764280', label: 'WhatsApp' },
              { icon: SiUpwork, href: 'https://www.upwork.com/freelancers/~01f86812e474fdb34d', label: 'Upwork' },
            ].map(({ icon: Icon, href, label }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.07, type: 'spring', stiffness: 300 }}
                whileHover={{ scale: 1.15, y: -3, borderColor: 'var(--accent)', color: 'var(--accent)' }}
                whileTap={{ scale: 0.9 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: '44px', height: '44px', borderRadius: '10px',
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  color: 'var(--text-secondary)', textDecoration: 'none',
                  transition: 'color 0.2s, border-color 0.2s',
                }}
                aria-label={label}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right side — interactive visual, desktop only */}
        <div className="hidden md:block">
          <HeroVisual />
        </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        style={{
          position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        }}
      >
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--accent), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
