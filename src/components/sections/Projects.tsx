import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, X, CheckCircle, Target, Lightbulb, TrendingUp, ShoppingBag, KeyRound, Activity, ClipboardList, Store, Plane, Utensils, Pizza, Building2, Cake, LayoutDashboard, Building, Wind, Sofa } from 'lucide-react'

function ProjectIcon({ title, color }: { title: string; color: string }) {
  const size = 48
  if (title === 'Marbella Home') return <Sofa size={size} color={color} />
  if (title === 'Proccoli') return <ShoppingBag size={size} color={color} />
  if (title === 'APEX FITNESS') return <Activity size={size} color={color} />
  if (title === 'Hospital SMS') return <ClipboardList size={size} color={color} />
  if (title === 'NEXMART') return <Store size={size} color={color} />
  if (title === 'TravelAI') return <Plane size={size} color={color} />
  if (title === 'Eato') return <Utensils size={size} color={color} />
  if (title === 'Pizzeria') return <Pizza size={size} color={color} />
  if (title === 'Estaein') return <Building2 size={size} color={color} />
  if (title === 'Maison Dorée') return <Cake size={size} color={color} />
  if (title === 'NiceAdmin') return <LayoutDashboard size={size} color={color} />
  if (title === 'IL Landing') return <Building size={size} color={color} />
  if (title === 'LandWind') return <Wind size={size} color={color} />
  return <KeyRound size={size} color={color} />
}

interface Project {
  title: string
  subtitle: string
  description: string
  problem: string
  solution: string
  features: string[]
  challenges: string
  results: string
  tags: string[]
  color: string
  liveUrl?: string
  githubUrl?: string
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })

  const rotX = useMotionValue(0)
  const rotY = useMotionValue(0)
  const springRotX = useSpring(rotX, { stiffness: 180, damping: 22 })
  const springRotY = useSpring(rotY, { stiffness: 180, damping: 22 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    rotX.set((e.clientY - rect.top - rect.height / 2) / (rect.height / 2) * -7)
    rotY.set((e.clientX - rect.left - rect.width / 2) / (rect.width / 2) * 7)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        rotateX: springRotX, rotateY: springRotY,
        transformPerspective: 1200,
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: '24px', overflow: 'hidden', cursor: 'pointer',
        display: 'flex', flexDirection: 'column',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = project.color
        el.style.boxShadow = `0 24px 60px ${project.color}40`
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--border)'
        el.style.boxShadow = 'none'
        rotX.set(0)
        rotY.set(0)
      }}
    >
      {/* Project header/banner */}
      <div style={{
        height: '200px', background: `linear-gradient(135deg, ${project.color}20, ${project.color}08)`,
        borderBottom: `1px solid var(--border)`, position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Abstract background shapes */}
        <div style={{
          position: 'absolute', width: '200px', height: '200px', borderRadius: '50%',
          background: `radial-gradient(circle, ${project.color}30, transparent 70%)`,
          top: '-50px', right: '-50px',
        }} />
        <div style={{
          position: 'absolute', width: '120px', height: '120px', borderRadius: '50%',
          background: `radial-gradient(circle, ${project.color}20, transparent 70%)`,
          bottom: '-30px', left: '30px',
        }} />

        <div style={{ textAlign: 'center', zIndex: 1 }}>
          <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'center' }}>
            <ProjectIcon title={project.title} color={project.color} />
          </div>
          <div style={{
            background: `${project.color}20`, border: `1px solid ${project.color}50`,
            borderRadius: '8px', padding: '4px 14px', display: 'inline-block',
            fontSize: '0.75rem', fontWeight: '700', color: project.color,
            letterSpacing: '0.05em',
          }}>
            {project.subtitle}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text)', marginBottom: '10px', letterSpacing: '-0.02em' }}>
          {project.title}
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '20px' }}>
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {project.tags.map(tag => (
            <span key={tag} style={{
              fontSize: '0.75rem', fontWeight: '600', padding: '4px 10px',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: '6px', color: 'var(--text-secondary)',
            }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '10px', marginTop: 'auto', paddingTop: '24px' }}>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpen}
            style={{
              flex: 1, background: project.color, color: '#fff', border: 'none',
              borderRadius: '10px', padding: '10px', fontWeight: '700',
              fontSize: '0.85rem', cursor: 'pointer',
            }}
          >
            Case Study →
          </motion.button>
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, borderColor: project.color }}
              style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: '10px', padding: '10px 14px', cursor: 'pointer',
                color: 'var(--text-secondary)', display: 'flex', alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              <Github size={16} />
            </motion.a>
          )}
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, borderColor: project.color }}
              style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: '10px', padding: '10px 14px', cursor: 'pointer',
                color: 'var(--text-secondary)', display: 'flex', alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              <ExternalLink size={16} />
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px', overflowY: 'auto',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        style={{
          background: 'var(--card)', border: `1px solid ${project.color}`,
          borderRadius: '24px', maxWidth: '700px', width: '100%',
          maxHeight: '85vh', overflowY: 'auto',
          boxShadow: `0 24px 80px ${project.color}40`,
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Modal header */}
        <div style={{
          padding: '28px 32px 24px',
          borderBottom: '1px solid var(--border)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
          position: 'sticky', top: 0, background: 'var(--card)', zIndex: 1,
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: project.color, fontWeight: '700', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Case Study
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text)', letterSpacing: '-0.03em' }}>
              {project.title}
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {project.subtitle}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  background: project.color, color: '#fff', border: 'none',
                  borderRadius: '10px', padding: '8px 14px',
                  fontWeight: '700', fontSize: '0.82rem', cursor: 'pointer',
                  textDecoration: 'none',
                }}
              >
                <ExternalLink size={13} />
                Live
              </motion.a>
            )}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: '10px', padding: '8px', cursor: 'pointer',
                color: 'var(--text-secondary)', display: 'flex', alignItems: 'center',
              }}
            >
              <X size={18} />
            </motion.button>
          </div>
        </div>

        <div style={{ padding: '32px' }}>
          {/* Problem */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{ background: `${project.color}20`, borderRadius: '8px', padding: '6px', color: project.color }}>
                <Target size={16} />
              </div>
              <h3 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Problem
              </h3>
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.8', paddingLeft: '38px' }}>
              {project.problem}
            </p>
          </div>

          {/* Solution */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{ background: `${project.color}20`, borderRadius: '8px', padding: '6px', color: project.color }}>
                <Lightbulb size={16} />
              </div>
              <h3 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Solution
              </h3>
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.8', paddingLeft: '38px' }}>
              {project.solution}
            </p>
          </div>

          {/* Features */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{ background: `${project.color}20`, borderRadius: '8px', padding: '6px', color: project.color }}>
                <CheckCircle size={16} />
              </div>
              <h3 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Key Features
              </h3>
            </div>
            <div style={{ paddingLeft: '38px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {project.features.map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: project.color, flexShrink: 0 }} />
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Results */}
          <div style={{
            background: `${project.color}10`, border: `1px solid ${project.color}30`,
            borderRadius: '16px', padding: '24px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <TrendingUp size={18} color={project.color} />
              <h3 style={{ fontSize: '0.9rem', fontWeight: '700', color: project.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Results
              </h3>
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text)', lineHeight: '1.8' }}>
              {project.results}
            </p>
          </div>

          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '28px' }}>
            {project.tags.map(tag => (
              <span key={tag} style={{
                fontSize: '0.8rem', fontWeight: '600', padding: '5px 12px',
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: '8px', color: 'var(--text-secondary)',
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const { t } = useTranslation()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [titleRef, titleInView] = useInView({ threshold: 0.3, triggerOnce: true })

  const projects: Project[] = t('projects.items', { returnObjects: true }) as Project[]

  useEffect(() => {
    const handler = (e: Event) => {
      const { title } = (e as CustomEvent<{ title: string }>).detail
      const match = projects.find(p => p.title === title)
      if (match) setSelectedProject(match)
    }
    window.addEventListener('openProjectModal', handler)
    return () => window.removeEventListener('openProjectModal', handler)
  }, [projects])

  return (
    <section id="projects" style={{ padding: '120px 24px', background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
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
            WORK
          </div>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800',
            letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: '16px',
          }}>
            {t('projects.title')}
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', lineHeight: '1.7' }}>
            {t('projects.subtitle')}
          </p>
        </motion.div>

        {/* Project cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
        }}>
          {projects.map((project, i) => (
            <ProjectCard
              key={i}
              project={project}
              index={i}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
