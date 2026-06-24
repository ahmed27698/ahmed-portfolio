import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { X, Folder } from 'lucide-react'
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiRedux,
  SiPrisma,
  SiWordpress,
  SiPhp,
  SiMysql,
  SiLaravel,
  SiAngular,
  SiHtml5,
  SiBootstrap,
  SiDotnet,
  SiVuedotjs,
  SiNuxt,
  SiSvelte,
} from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa6'
import { PiFileCSharpBold } from 'react-icons/pi'

interface Tech {
  name: string
  level: number
  category: string
  color: string
  description: string
  usage: string
  projects: string[]
}

const technologies: Tech[] = [
  {
    name: 'Html', level: 98, category: 'Language', color: '#e34f26',
    description: 'The structural backbone of every web page. Semantic HTML5 elements communicate meaning to browsers, assistive technologies, and search engines.',
    usage: 'Write fully semantic markup from scratch: proper heading hierarchies, ARIA roles for accessibility, structured forms, and SEO-optimized meta tags.',
    projects: ['Proccoli', 'Pizzeria', 'NEXMART', 'TravelAI', 'Eato', 'Estaein', 'Maison Dorée', 'NiceAdmin', 'IL Landing', 'LandWind', 'APEX FITNESS', 'Hospital SMS'],
  },
  {
    name: 'Css', level: 98, category: 'Styling', color: '#1572b6',
    description: 'The visual language of the web. Controls every aspect of how content looks: layout, colors, typography, animations, and responsive behavior.',
    usage: 'Leverage modern CSS: Grid and Flexbox for layouts, custom properties for theming, keyframe animations, and intrinsic design patterns that work without breakpoints.',
    projects: ['Proccoli', 'Pizzeria', 'NEXMART', 'TravelAI', 'Eato', 'Estaein', 'Maison Dorée', 'NiceAdmin', 'IL Landing', 'LandWind', 'APEX FITNESS', 'Hospital SMS'],
  },
  {
    name: 'Bootstrap', level: 95, category: 'Styling', color: '#7952b3',
    description: 'A widely-used CSS framework providing a responsive grid, pre-styled components, and utility classes for rapid UI development.',
    usage: 'Apply Bootstrap\'s grid for rapid client projects, customizing via SCSS variables to match brand guidelines without fighting the framework.',
    projects: ['NiceAdmin'],
  },
  {
    name: 'Tailwind CSS', level: 95, category: 'Styling', color: '#38bdf8',
    description: 'A utility-first CSS framework that composes styles directly in markup. Enables rapid, consistent design without leaving HTML.',
    usage: 'Primary styling tool for all modern projects. Pair with CSS variables for dynamic theming and combine with Framer Motion for polished, accessible interfaces.',
    projects: ['Proccoli', 'APEX FITNESS', 'Eato', 'Estaein', 'Maison Dorée'],
  },
  {
    name: 'Framer Motion', level: 85, category: 'Animation', color: '#ff4f40',
    description: 'A production-ready motion library for React. Declarative animations, gesture handling, and layout animations with spring physics built-in. Used alongside GSAP as part of the animation toolkit.',
    usage: 'Power everything from page transitions and scroll-triggered reveals to complex layout animations. Spring physics and the variants system make UI feel genuinely alive.',
    projects: ['LandWind', 'IL Landing'],
  },
  {
    name: 'JavaScript', level: 90, category: 'Language', color: '#f7df1e',
    description: 'The programming language of the web. Runs in every browser and powers dynamic behavior, async operations, and complex application logic.',
    usage: 'Deep understanding of the event loop, closures, prototypes, and async patterns. Foundation for all frontend work and Node.js backends.',
    projects: ['Proccoli', 'Pizzeria', 'NEXMART', 'TravelAI', 'Eato', 'Estaein', 'Maison Dorée', 'NiceAdmin', 'IL Landing', 'LandWind', 'APEX FITNESS', 'Hospital SMS'],
  },
  {
    name: 'TypeScript', level: 85, category: 'Language', color: '#3178c6',
    description: 'A strongly-typed superset of JavaScript that catches errors at compile time. Adds interfaces, generics, and rich IDE tooling to any JS project.',
    usage: 'Default choice for every new project. Type API responses, component props, and state shapes. It eliminates entire classes of runtime bugs and makes refactoring safe.',
    projects: ['Proccoli', 'Pizzeria', 'NEXMART', 'APEX FITNESS', 'Hospital SMS', 'Estaein', 'Maison Dorée'],
  },
  {
    name: 'C#', level: 70, category: 'Language', color: '#239122',
    description: 'A modern, object-oriented language from Microsoft used with .NET for backend services, APIs, and enterprise applications.',
    usage: 'Build REST APIs with ASP.NET Core, leveraging Entity Framework for database access and C#\'s strong type system for business logic layers.',
    projects: ['TravelAI'],
  },
  {
    name: 'PHP', level: 80, category: 'Backend', color: '#777bb4',
    description: 'A server-side scripting language powering over 75% of the web. Used for dynamic content, database interactions, and server-side logic.',
    usage: 'Build custom WordPress themes, REST APIs, and standalone backend scripts. Apply MVC patterns and PSR standards for maintainable PHP.',
    projects: [],
  },
  {
    name: 'React', level: 90, category: 'Frontend', color: '#61dafb',
    description: 'A JavaScript library for building component-driven user interfaces. Enables composable, predictable UIs through unidirectional data flow and hooks.',
    usage: 'Primary frontend library. Compose complex UIs from atomic components, manage state with hooks and context, and optimize rendering with memoization.',
    projects: ['LandWind', 'IL Landing'],
  },
  {
    name: 'Next.js', level: 88, category: 'Frontend', color: '#ffffff',
    description: 'A React meta-framework with SSR, SSG, and ISR built-in. Adds file-based routing, API routes, image optimization, and React Server Components.',
    usage: 'Go-to framework for production React apps. Use the App Router for layouts, Server Components to reduce client bundle, and API routes for backend logic.',
    projects: ['Proccoli', 'Pizzeria', 'Hospital SMS'],
  },
  {
    name: 'Vue.js', level: 78, category: 'Frontend', color: '#42b883',
    description: 'A progressive JavaScript framework with a reactive data system and component architecture. Known for approachability, clean SFCs, and a powerful template syntax.',
    usage: 'Build reactive components with the Composition API and <script setup> syntax. Use Vue\'s transition system for animations and Pinia for predictable state management.',
    projects: ['Maison Dorée', 'APEX FITNESS'],
  },
  {
    name: 'Nuxt.js', level: 72, category: 'Frontend', color: '#00dc82',
    description: 'A Vue meta-framework providing SSR, file-based routing, auto-imports, and full-stack capabilities. The Vue ecosystem\'s answer to Next.js.',
    usage: 'Leverage Nuxt\'s auto-import system, composables convention, and server routes to build full-stack Vue apps with excellent SEO out of the box.',
    projects: ['APEX FITNESS'],
  },
  {
    name: 'Angular', level: 83, category: 'Frontend', color: '#dd1b16',
    description: 'A full-featured TypeScript framework from Google with a strong opinionated architecture. Includes DI, reactive forms, routing, and HTTP client built-in.',
    usage: 'Build large-scale SPAs with Angular\'s module system, reactive forms, and RxJS for async data streams. Use standalone components and signals for modern patterns.',
    projects: ['Estaein'],
  },
  {
    name: 'Redux Toolkit', level: 82, category: 'State', color: '#764abc',
    description: 'The official, opinionated Redux state management library. Simplifies boilerplate with slices, createAsyncThunk, and the powerful RTK Query data-fetching layer.',
    usage: 'Manage complex global state including user auth sessions, theme preferences, and async data fetching. RTK Query replaces custom fetch logic with type-safe, cached queries.',
    projects: ['Proccoli'],
  },
  {
    name: 'Prisma', level: 78, category: 'Database', color: '#24B1B1',
    description: 'A next-generation Node.js ORM with a type-safe client auto-generated from your schema. Makes database queries feel like plain TypeScript objects.',
    usage: 'Define schemas declaratively, run migrations safely, and query databases with full autocomplete. Used with NeonDB (PostgreSQL) and MySQL across production apps.',
    projects: ['Pizzeria', 'Hospital SMS'],
  },
  {
    name: 'MySQL', level: 75, category: 'Database', color: '#4479a1',
    description: 'A battle-tested relational database management system used in production by some of the world\'s largest applications.',
    usage: 'Design normalized relational schemas, write complex JOINs, and optimize slow queries with indexes. Used in PHP and Laravel backends for client projects.',
    projects: [],
  },
  {
    name: 'WordPress', level: 75, category: 'CMS', color: '#21759b',
    description: 'The world\'s most popular CMS, powering over 40% of the web. A full platform for content management, blogging, and e-commerce.',
    usage: 'Build custom themes from scratch using the PHP template hierarchy, register custom post types and fields, and extend functionality with focused plugins.',
    projects: [],
  },
  {
    name: 'SvelteKit', level: 74, category: 'Frontend', color: '#ff3e00',
    description: 'A full-stack Svelte framework with file-based routing, server-side rendering, and an elegant adapter system. Compiles components to vanilla JS for minimal bundle sizes.',
    usage: 'Built NEXMART e-commerce marketplace using SvelteKit\'s form actions, server load functions, and reactive stores — delivering a full-stack app without a separate backend framework.',
    projects: ['NEXMART', 'Eato'],
  },
  {
    name: 'Laravel', level: 40, category: 'Learning', color: '#ff2d20',
    description: 'An elegant PHP framework providing expressive ORM (Eloquent), powerful routing, queue system, and full authentication scaffolding.',
    usage: 'Currently exploring Laravel\'s MVC architecture, Eloquent relationships, and Blade templating to add a polished PHP framework to the backend toolkit.',
    projects: [],
  },
  {
    name: 'DotNET', level: 40, category: 'Learning', color: '#512bd4',
    description: 'Microsoft\'s cross-platform framework for building web, desktop, and mobile apps with C#. ASP.NET Core is its high-performance web stack.',
    usage: 'Exploring ASP.NET Core for building REST APIs: middleware pipeline, dependency injection, Entity Framework Core, and structured logging.',
    projects: ['TravelAI'],
  },
]

const techIcons = {
  'React': SiReact,
  'Next.js': SiNextdotjs,
  'TypeScript': SiTypescript,
  'JavaScript': SiJavascript,
  'Tailwind CSS': SiTailwindcss,
  'Framer Motion': SiFramer,
  'Redux Toolkit': SiRedux,
  'Prisma': SiPrisma,
  'WordPress': SiWordpress,
  'PHP': SiPhp,
  'MySQL': SiMysql,
  'Laravel': SiLaravel,
  'Angular': SiAngular,
  'Html': SiHtml5,
  'Css': FaCss3Alt,
  'Bootstrap': SiBootstrap,
  'C#': PiFileCSharpBold,
  'DotNET': SiDotnet,
  'Vue.js': SiVuedotjs,
  'Nuxt.js': SiNuxt,
  'SvelteKit': SiSvelte,
}

// ─── Skill detail panel ───────────────────────────────────────────────────────

function SkillPanel({ tech, onClose, onProjectClick }: { tech: Tech; onClose: () => void; onProjectClick: (name: string) => void }) {
  const Icon = techIcons[tech.name as keyof typeof techIcons]
  const [barRef, barInView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 300,
          background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)',
        }}
      />
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        style={{
          position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 400,
          width: '420px', maxWidth: '100vw',
          background: 'var(--surface)', borderLeft: '1px solid var(--border)',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid var(--border)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          position: 'sticky', top: 0, background: 'var(--surface)', zIndex: 1,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '54px', height: '54px', borderRadius: '14px',
              background: `${tech.color}18`,
              border: `1.5px solid ${tech.color}40`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              {Icon && <Icon size={28} color={tech.color} />}
            </div>
            <div>
              <div style={{ fontWeight: '800', fontSize: '1.15rem', color: 'var(--text)', lineHeight: 1 }}>
                {tech.name}
              </div>
              <div style={{
                fontSize: '0.68rem', fontWeight: '700', color: tech.color,
                background: `${tech.color}18`, borderRadius: '6px', padding: '2px 8px',
                display: 'inline-block', marginTop: '6px',
                textTransform: 'uppercase', letterSpacing: '0.06em',
              }}>
                {tech.category}
              </div>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            style={{
              background: 'var(--card)', border: '1px solid var(--border)',
              borderRadius: '8px', padding: '8px', cursor: 'pointer',
              color: 'var(--text-secondary)', display: 'flex', alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <X size={16} />
          </motion.button>
        </div>

        {/* Body */}
        <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: '28px' }}>

          {/* Proficiency bar */}
          <div ref={barRef}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '10px' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Proficiency
              </span>
              <span style={{ fontSize: '1rem', fontWeight: '800', color: tech.color }}>
                {tech.level}%
              </span>
            </div>
            <div style={{ height: '6px', background: 'var(--card)', borderRadius: '3px', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={barInView ? { width: `${tech.level}%` } : {}}
                transition={{ duration: 1.1, ease: 'easeOut', delay: 0.2 }}
                style={{
                  height: '100%',
                  background: `linear-gradient(90deg, ${tech.color}, ${tech.color}aa)`,
                  borderRadius: '3px',
                  boxShadow: `0 0 8px ${tech.color}60`,
                }}
              />
            </div>
            {tech.category === 'Learning' && (
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '7px' }}>
                Currently learning, growing every week
              </div>
            )}
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'var(--border)' }} />

          {/* About */}
          <div>
            <div style={{
              fontSize: '0.72rem', fontWeight: '700', color: 'var(--text-muted)',
              textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px',
            }}>
              About
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.8', margin: 0 }}>
              {tech.description}
            </p>
          </div>

          {/* How I use it */}
          <div style={{
            background: `${tech.color}0d`,
            border: `1px solid ${tech.color}28`,
            borderRadius: '14px', padding: '18px 20px',
          }}>
            <div style={{
              fontSize: '0.72rem', fontWeight: '700', color: tech.color,
              textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px',
            }}>
              How I use it
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text)', lineHeight: '1.8', margin: 0 }}>
              {tech.usage}
            </p>
          </div>

          {/* Used in projects */}
          {tech.projects.length > 0 && (
            <div>
              <div style={{
                fontSize: '0.72rem', fontWeight: '700', color: 'var(--text-muted)',
                textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px',
              }}>
                Used in
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {tech.projects.map(project => (
                  <motion.button
                    key={project}
                    onClick={() => onProjectClick(project)}
                    whileHover={{ scale: 1.04, borderColor: tech.color }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '7px',
                      background: 'var(--card)', border: '1px solid var(--border)',
                      borderRadius: '9px', padding: '7px 13px',
                      fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-secondary)',
                      cursor: 'pointer',
                    }}
                  >
                    <Folder size={12} color={tech.color} />
                    {project}
                  </motion.button>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </>
  )
}

// ─── Tech card ────────────────────────────────────────────────────────────────

function TechCard({ tech, index, onClick }: { tech: Tech; index: number; onClick: () => void }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const Icon = techIcons[tech.name as keyof typeof techIcons]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.04, ease: 'backOut' }}
      whileHover={{ y: -8, scale: 1.05, transition: { duration: 0.2 } }}
      onClick={onClick}
      style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: '16px', padding: '20px',
        display: 'flex', flexDirection: 'column', gap: '12px',
        cursor: 'pointer', position: 'relative', overflow: 'hidden',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = tech.color
        el.style.boxShadow = `0 0 20px ${tech.color}33`
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--border)'
        el.style.boxShadow = 'none'
      }}
    >
      {/* Category badge */}
      <div style={{
        position: 'absolute', top: '12px', right: '12px',
        fontSize: '0.65rem', fontWeight: '600', color: 'var(--text-muted)',
        background: 'var(--surface)', borderRadius: '6px', padding: '2px 8px',
        textTransform: 'uppercase', letterSpacing: '0.06em',
      }}>
        {tech.category}
      </div>

      {/* Logo */}
      <div style={{
        width: '44px', height: '44px', borderRadius: '10px',
        background: `${tech.color}15`,
        border: `1px solid ${tech.color}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: tech.color,
      }}>
        {Icon && <Icon size={24} />}
      </div>

      {/* Name + bar */}
      <div>
        <div style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text)', marginBottom: '8px' }}>
          {tech.name}
        </div>
        <div style={{ height: '4px', background: 'var(--surface)', borderRadius: '2px', overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: `${tech.level}%` } : {}}
            transition={{ duration: 1, delay: index * 0.04 + 0.3, ease: 'easeOut' }}
            style={{ height: '100%', background: tech.color, borderRadius: '2px' }}
          />
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', fontWeight: '500' }}>
          {tech.level}%{tech.category === 'Learning' ? ' • Learning' : ''}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function TechStack() {
  const { t } = useTranslation()
  const [titleRef, titleInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [selectedTech, setSelectedTech] = useState<Tech | null>(null)

  return (
    <section id="stack" style={{ padding: '120px 24px' }}>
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
            STACK
          </div>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800',
            letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: '16px',
          }}>
            {t('stack.title')}
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', lineHeight: '1.7' }}>
            {t('stack.subtitle')}
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '10px' }}>
            Click any skill to learn more
          </p>
        </motion.div>

        {/* Tech grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '16px',
        }}>
          {technologies.map((tech, i) => (
            <TechCard
              key={tech.name}
              tech={tech}
              index={i}
              onClick={() => setSelectedTech(tech)}
            />
          ))}
        </div>
      </div>

      {/* Skill detail panel */}
      <AnimatePresence>
        {selectedTech && (
          <SkillPanel
            tech={selectedTech}
            onClose={() => setSelectedTech(null)}
            onProjectClick={(projectName) => {
              setSelectedTech(null)
              setTimeout(() => {
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                window.dispatchEvent(new CustomEvent('openProjectModal', { detail: { title: projectName } }))
              }, 320)
            }}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
