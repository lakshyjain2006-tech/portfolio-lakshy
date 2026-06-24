import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  FiGithub, FiMail, FiLinkedin, FiMapPin, FiExternalLink,
  FiTerminal, FiCpu, FiZap, FiUser, FiCode, FiLayers,
  FiAward, FiTarget, FiSend, FiDownload, FiChevronRight,
  FiRadio, FiActivity, FiGrid, FiCheck, FiClock, FiSun, FiMoon
} from 'react-icons/fi'
import { SiNodedotjs, SiExpress, SiMongodb, SiFirebase, SiReact, SiTailwindcss, SiJavascript, SiPython, SiGit, SiRedis } from 'react-icons/si'

// ─── DATA ────────────────────────────────────────────────────────────────────

const BOOT_LINES = [
  { text: 'INITIALIZING CANDIDATE PROFILE...', delay: 0 },
  { text: 'LOADING EXPERIENCE...', delay: 600 },
  { text: 'LOADING PROJECTS...', delay: 1000 },
  { text: 'LOADING SKILLS...', delay: 1400 },
  { text: '█████████████████████████ 100%', delay: 1800 },
  { text: 'CANDIDATE DETECTED ──────────────────', delay: 2200 },
]

const FiBriefcase = FiCpu

const INTERVIEW_QS = [
  { id: 'about', label: 'Tell me about yourself', icon: FiUser },
  { id: 'projects', label: 'Show your best projects', icon: FiLayers },
  { id: 'skills', label: 'What technologies do you know?', icon: FiCode },
  { id: 'education', label: 'Show education', icon: FiAward },
  { id: 'experience', label: 'Show experience', icon: FiBriefcase },
  { id: 'why', label: 'Why should we hire you?', icon: FiZap },
  { id: 'goals', label: 'Future goals', icon: FiTarget },
  { id: 'contact', label: 'Contact information', icon: FiSend },
]

const MISSIONS = [
  {
    id: '01', name: 'Blood Bridge', status: 'COMPLETED',
    objective: 'Connect blood donors and recipients in real-time during emergencies using geolocation and AI.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Firebase'],
    features: ['Real-time donor search', 'Blood type verification', 'Geolocation matching', 'AI chatbot'],
    demoUrl: 'https://github.com/lakshyjain2006-tech/blood-bridge',
    color: '#ef4444',
    icon: '🩸',
  },
  {
    id: '02', name: 'Precisionist', status: 'COMPLETED',
    objective: 'Help visually impaired users understand their surroundings through AI-powered image analysis.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Gemini AI'],
    features: ['Image analysis', 'Voice assistance', 'Multilingual support'],
    demoUrl: 'https://github.com/lakshyjain2006-tech/project_phi',
    color: '#6366f1',
    icon: '👁',
  },
  {
    id: '03', name: 'Aether Intelligence', status: 'COMPLETED',
    objective: 'AI-powered adaptive exam preparation platform for JEE Advanced, NEET, UPSC, and GATE.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Gemini AI'],
    features: ['Real-time AI tutor', 'Adaptive quizzes', 'Smart study plans', 'Analytics & gamification'],
    demoUrl: 'https://shekunj-lakshy.vercel.app/',
    color: '#8b5cf6',
    icon: '🌌',
  },
  {
    id: '04', name: 'Spotify Clone', status: 'COMPLETED',
    objective: 'Full-featured music streaming UI recreation with seamless playback experience.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    features: ['Music playback', 'Playlist management', 'Responsive design'],
    demoUrl: 'https://gaanelal.netlify.app/',
    color: '#1db954',
    icon: '🎵',
  },
  {
    id: '05', name: 'Blinkit Clone', status: 'COMPLETED',
    objective: 'Modern instant grocery delivery platform with real-time tracking interface.',
    tech: ['React', 'Node.js', 'MongoDB'],
    features: ['Product catalog', 'Cart system', 'Order tracking'],
    demoUrl: 'https://blinkitclone-lakshy.netlify.app/',
    color: '#f59e0b',
    icon: '⚡',
  },
]

const SKILLS = [
  { label: 'Frontend Development', pct: 90, icons: [SiReact, SiTailwindcss, SiJavascript] },
  { label: 'Backend Development', pct: 80, icons: [SiNodedotjs, SiExpress] },
  { label: 'Database Management', pct: 75, icons: [SiMongodb, SiFirebase, SiRedis] },
  { label: 'Problem Solving / DSA', pct: 70, icons: [SiPython] },
  { label: 'AI Integration', pct: 75, icons: [FiCpu] },
]

const EVAL = [
  { label: 'Full Stack Development', status: 'PASS' },
  { label: 'Problem Solving', status: 'PASS' },
  { label: 'Team Collaboration', status: 'PASS' },
  { label: 'Project Experience', status: 'PASS' },
  { label: 'Learning Velocity', status: 'PASS' },
]

// ─── HELPERS ─────────────────────────────────────────────────────────────────

const Dot = ({ color = '#10b981', pulse = false }) => (
  <span className="relative inline-flex items-center justify-center w-2 h-2 mr-2">
    <span className="block w-2 h-2 rounded-full" style={{ background: color }} />
    {pulse && <span className="absolute w-2 h-2 rounded-full animate-ping" style={{ background: color, opacity: 0.4 }} />}
  </span>
)

const StatusBadge = ({ status }) => {
  const color = status === 'COMPLETED' ? 'var(--success)' : status === 'IN PROGRESS' ? 'var(--amber)' : 'var(--accent)'
  return (
    <span className="inline-flex items-center font-mono text-xs px-2 py-0.5 rounded" style={{ color, background: 'rgba(16,185,129,0.08)', border: '1px solid var(--border)' }}>
      <Dot color={color} pulse={status === 'IN PROGRESS'} />
      {status}
    </span>
  )
}

const Tag = ({ children }) => (
  <span className="font-mono text-xs px-2 py-0.5 rounded-sm" style={{ background: 'rgba(99,102,241,0.12)', color: 'var(--accent-hover)', border: '1px solid var(--border)' }}>
    {children}
  </span>
)

// ─── LOADING SCREEN ───────────────────────────────────────────────────────────

function LoadingScreen({ onDone }) {
  const [lines, setLines] = useState([])
  const [showName, setShowName] = useState(false)
  const [showStatus, setShowStatus] = useState(false)

  useEffect(() => {
    BOOT_LINES.forEach(({ text, delay }) => {
      setTimeout(() => setLines(l => [...l, text]), delay)
    })
    setTimeout(() => setShowName(true), 2800)
    setTimeout(() => setShowStatus(true), 3400)
    setTimeout(() => onDone(), 5000)
  }, [])

  return (
    <motion.div className="fixed inset-0 z-50 flex flex-col items-center justify-center grid-bg"
      exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
      <div className="w-full max-w-2xl px-4 sm:px-8">
        {/* Terminal lines */}
        <div className="font-mono text-sm mb-10 space-y-1" style={{ color: 'var(--text3)' }}>
          {lines.map((line, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              {line.startsWith('█') ? (
                <span style={{ color: 'var(--accent)' }}>{line}</span>
              ) : line.startsWith('CANDIDATE') ? (
                <span style={{ color: 'var(--success)' }}>{line}</span>
              ) : (
                <><span style={{ color: 'var(--accent)' }}>›</span> {line}</>
              )}
            </motion.div>
          ))}
        </div>

        {/* Name */}
        <AnimatePresence>
          {showName && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="font-mono text-xs mb-3" style={{ color: 'var(--text3)', letterSpacing: '0.3em' }}>IDENTIFIED ──</div>
              <h1 className="font-sans font-black text-5xl sm:text-6xl md:text-8xl tracking-tight text-gradient mb-2">
                LAKSHY JAIN
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Status */}
        <AnimatePresence>
          {showStatus && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <Dot color="var(--success)" pulse />
                <span className="font-mono text-sm" style={{ color: 'var(--success)' }}>AVAILABLE FOR INTERNSHIPS</span>
              </div>
              <div className="flex items-center gap-3">
                <FiTarget className="text-indigo-400" size={14} />
                <span className="font-mono text-sm" style={{ color: 'var(--text2)' }}>MISSION: BECOME A SOFTWARE DEVELOPMENT ENGINEER</span>
              </div>
              <motion.div className="mt-8 h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }}
                initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 0.3 }} />
              <p className="font-mono text-xs text-center" style={{ color: 'var(--text3)' }}>
                LAUNCHING MISSION CONTROL<span className="blink">_</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// ─── HEADER ───────────────────────────────────────────────────────────────────

function Header({ onInterview, theme, toggleTheme }) {
  const isLight = theme === 'light'
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="flex items-center justify-between px-4 sm:px-6 py-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 rounded flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid var(--border)' }}>
            <FiRadio size={13} className="text-indigo-400" />
          </div>
          <span className="font-mono text-xs sm:text-sm font-medium" style={{ color: 'var(--text2)' }}>MISSION CONTROL</span>
          <span className="hidden sm:block font-mono text-xs px-2 py-0.5 rounded" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--success)', border: '1px solid rgba(16,185,129,0.25)' }}>LIVE</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          {['Projects', 'Skills', 'About', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="font-mono text-xs transition-colors" style={{ color: 'var(--text3)' }}
              onMouseEnter={e => e.target.style.color = 'var(--text)'} onMouseLeave={e => e.target.style.color = 'var(--text3)'}>
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme}
            className="w-8 h-8 flex items-center justify-center rounded transition-all"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid var(--border)', color: 'var(--accent-hover)' }}
            title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}>
            {isLight ? <FiMoon size={13} /> : <FiSun size={13} />}
          </button>
          <button onClick={onInterview} className="hidden sm:flex items-center gap-2 px-4 py-2 rounded text-sm font-semibold transition-all"
            style={{ background: 'rgba(99,102,241,0.15)', color: 'var(--accent-hover)', border: '1px solid var(--border)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.28)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.15)'; e.currentTarget.style.borderColor = 'var(--border)' }}>
            <FiTerminal size={13} />
            Interview
          </button>
          <button onClick={() => setMenuOpen(o => !o)} className="md:hidden w-8 h-8 flex items-center justify-center rounded"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid var(--border)', color: 'var(--accent-hover)' }}>
            <span className="font-mono text-xs">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2" style={{ borderTop: '1px solid var(--border)' }}>
          {['Projects', 'Skills', 'About', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}
              className="font-mono text-xs py-2 transition-colors" style={{ color: 'var(--text2)' }}>
              {item}
            </a>
          ))}
          <button onClick={() => { onInterview(); setMenuOpen(false) }}
            className="flex items-center gap-2 px-4 py-2 rounded text-sm font-semibold mt-1"
            style={{ background: 'rgba(99,102,241,0.15)', color: 'var(--accent-hover)', border: '1px solid var(--border)' }}>
            <FiTerminal size={13} />
            Interview
          </button>
        </div>
      )}
    </header>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero({ onInterview }) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative grid-bg pt-16 overflow-hidden">
      {/* Ambient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)' }} />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-center relative z-10 px-4 sm:px-6 w-full max-w-2xl">
        {/* Eyebrow */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="inline-flex items-center gap-2 font-mono text-xs mb-8 px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid var(--border)', color: 'var(--accent-hover)' }}>
          <Dot color="var(--success)" pulse />
          AVAILABLE FOR INTERNSHIPS · CSE 2028
        </motion.div>

        {/* Name */}
        <h1 className="font-black text-[clamp(3rem,14vw,9rem)] leading-none tracking-tight mb-2">
          <span className="text-gradient">LAKSHY</span>
          <br />
          <span className="text-gradient">JAIN</span>
        </h1>

        {/* Role */}
        <div className="font-mono text-base md:text-xl mb-2" style={{ color: 'var(--accent)', letterSpacing: '0.15em' }}>
          FULL STACK DEVELOPER
        </div>
        <div className="font-sans text-sm mb-10" style={{ color: 'var(--text3)' }}>
          Computer Science Engineering · Acropolis Institute of Technology & Research
        </div>

        {/* Mission statement */}
        <div className="inline-block mb-10 px-4 py-2.5 rounded-lg max-w-full" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <span className="font-mono text-xs" style={{ color: 'var(--text3)' }}>MISSION STATUS ── </span>
          <span className="font-mono text-xs" style={{ color: 'var(--text2)' }}>BUILDING THE FUTURE, ONE PROJECT AT A TIME</span>
        </div>

        {/* CTA */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <motion.button onClick={onInterview} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 px-5 py-3 rounded-lg font-semibold text-sm"
            style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))', color: 'var(--text-primary)', boxShadow: '0 0 30px rgba(99,102,241,0.35)' }}>
            <FiTerminal size={15} />
            Start Interview
          </motion.button>
          <motion.a href="/Lakshy-Jain-resume.pdf" target="_blank" rel="noopener noreferrer"
            aria-label="View and download Lakshy Jain's resume"
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 px-5 py-3 rounded-lg font-semibold text-sm glass-bright"
            style={{ color: 'var(--text2)' }}>
            <FiDownload size={15} />
            View Resume
          </motion.a>
        </div>
      </motion.div>


    </section>
  )
}

// ─── MISSIONS ─────────────────────────────────────────────────────────────────

function MissionCard({ mission, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      className="relative flex h-full flex-col rounded-xl p-6 cursor-default transition-all duration-300"
      style={{
        background: hovered ? 'var(--surface)' : 'var(--card)',
        border: hovered ? `1px solid ${mission.color}40` : '1px solid var(--border)',
        boxShadow: hovered ? `0 0 40px ${mission.color}15` : 'none',
      }}>
      {/* Header row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
            style={{ background: `${mission.color}15`, border: `1px solid ${mission.color}25` }}>
            {mission.icon}
          </div>
          <div>
            <div className="font-mono text-xs mb-1" style={{ color: 'var(--text3)' }}>MISSION {mission.id}</div>
            <h3 className="font-bold text-base" style={{ color: 'var(--text)' }}>{mission.name}</h3>
          </div>
        </div>
        <StatusBadge status={mission.status} />
      </div>

      {/* Objective */}
      <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--text3)' }}>{mission.objective}</p>

      {/* Tech */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {mission.tech.map(t => <Tag key={t}>{t}</Tag>)}
      </div>

      {/* Features */}
      <div className="space-y-1 mb-5">
        {mission.features.map(f => (
          <div key={f} className="flex items-center gap-2">
            <FiCheck size={10} style={{ color: mission.color, flexShrink: 0 }} />
            <span className="font-mono text-xs" style={{ color: 'var(--text3)' }}>{f}</span>
          </div>
        ))}
      </div>

      {/* Project action */}
      <motion.a href={mission.demoUrl} target="_blank" rel="noopener noreferrer"
        whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}
        aria-label={`Open ${mission.name} live demo`}
        className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-semibold transition-colors"
        style={{
          color: mission.color,
          background: `${mission.color}12`,
          border: `1px solid ${mission.color}35`,
        }}>
        <FiExternalLink size={14} />
        Live Demo
      </motion.a>
    </motion.div>
  )
}

function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionLabel icon={FiLayers} label="ACTIVE MISSIONS" />
        <SectionTitle>Mission<br />Deployments</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
          {MISSIONS.map((m, i) => <MissionCard key={m.id} mission={m} index={i} />)}
        </div>
      </div>
    </section>
  )
}

// ─── SKILLS ───────────────────────────────────────────────────────────────────

function SkillBar({ skill, index }) {
  const [inView, setInView] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.1 }}
      className="p-5 rounded-xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {skill.icons.map((Icon, i) => <Icon key={i} size={13} className="text-indigo-400" />)}
          </div>
          <span className="font-medium text-sm" style={{ color: 'var(--text)' }}>{skill.label}</span>
        </div>
        <span className="font-mono text-sm font-bold accent-gradient">{skill.pct}%</span>
      </div>
      <div className="h-1.5 rounded-full" style={{ background: 'var(--border2)' }}>
        <motion.div className="h-1.5 rounded-full"
          style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent3))', width: inView ? `${skill.pct}%` : '0%' }}
          initial={{ width: '0%' }}
          animate={{ width: inView ? `${skill.pct}%` : '0%' }}
          transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: 'easeOut' }} />
      </div>
    </motion.div>
  )
}

function Skills() {
  const techIcons = [
    { Icon: SiReact, label: 'React' }, { Icon: SiNodedotjs, label: 'Node.js' },
    { Icon: SiMongodb, label: 'MongoDB' }, { Icon: SiFirebase, label: 'Firebase' },
    { Icon: SiTailwindcss, label: 'Tailwind' }, { Icon: SiJavascript, label: 'JavaScript' },
    { Icon: SiPython, label: 'Python' }, { Icon: SiGit, label: 'Git' },
    { Icon: SiExpress, label: 'Express' }, { Icon: SiRedis, label: 'Redis' },
  ]

  return (
    <section id="skills" className="py-20 md:py-32 px-4 sm:px-6 md:px-12" style={{ background: 'var(--surface)' }}>
      <div className="max-w-4xl mx-auto">
        <SectionLabel icon={FiActivity} label="CAPABILITY MATRIX" />
        <SectionTitle>Technical<br />Arsenal</SectionTitle>

        <div className="mt-12 space-y-3 mb-12">
          {SKILLS.map((s, i) => <SkillBar key={s.label} skill={s} index={i} />)}
        </div>

        {/* Tech grid */}
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-3">
          {techIcons.map(({ Icon, label }) => (
            <motion.div key={label} whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center gap-2 p-3 rounded-xl transition-all"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <Icon size={20} className="text-indigo-400" />
              <span className="font-mono text-xs" style={{ color: 'var(--text3)' }}>{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── EDUCATION ────────────────────────────────────────────────────────────────

function Education() {
  const milestones = [
    { year: '2010', label: 'Class X', sub: 'CBSE Board', stat: '83%', color: '#6366f1' },
    { year: '2022', label: 'Class XII', sub: 'CBSE Board', stat: '79%', color: '#818cf8' },
    { year: '2024', label: 'B.Tech CSE', sub: 'Acropolis Institute of Technology & Research', stat: 'CGPA 7.17', color: '#a5b4fc' },
    { year: '2028', label: 'Expected Graduation', sub: 'Full Stack · AI · Cloud', stat: 'IN PROGRESS', color: '#10b981', future: true },
  ]

  return (
    <section id="about" className="py-20 md:py-32 px-4 sm:px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <SectionLabel icon={FiAward} label="MISSION TIMELINE" />
        <SectionTitle>Education<br />Log</SectionTitle>

        <div className="mt-12 relative">
          <div className="absolute left-[60px] sm:left-[90px] top-0 bottom-0 w-px" style={{ background: 'linear-gradient(to bottom, transparent, var(--accent), transparent)', opacity: 0.3 }} />
          <div className="space-y-6 sm:space-y-8">
            {milestones.map((m, i) => (
              <motion.div key={m.year} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="flex gap-4 sm:gap-8 items-start">
                <div className="w-[60px] sm:w-[90px] shrink-0 text-right">
                  <span className="font-mono text-xs sm:text-sm font-bold" style={{ color: m.color }}>{m.year}</span>
                </div>
                <div className="relative flex items-center justify-center w-3 h-3 mt-1 shrink-0" style={{ marginLeft: '-6px' }}>
                  <div className="w-3 h-3 rounded-full" style={{ background: m.color, boxShadow: `0 0 10px ${m.color}60` }} />
                </div>
                <div className="flex-1 p-4 sm:p-5 rounded-xl" style={{
                  background: m.future ? 'rgba(16,185,129,0.06)' : 'var(--card)',
                  border: `1px solid ${m.future ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                }}>
                  <div className="flex items-start sm:items-center justify-between flex-wrap gap-2">
                    <div>
                      <div className="font-semibold text-sm sm:text-base" style={{ color: 'var(--text)' }}>{m.label}</div>
                      <div className="font-mono text-xs mt-0.5" style={{ color: 'var(--text3)' }}>{m.sub}</div>
                    </div>
                    <span className="font-mono text-xs sm:text-sm font-bold shrink-0" style={{ color: m.color }}>{m.stat}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────

const ACHIEVEMENTS = [
  'Active member and Web Developer at ACM Student Chapter.',
  'Web Developer at Acropolis Blockchain Club and developer of the club\'s website.',
  'Developed multiple Full Stack and AI-powered web applications.',
  'Regularly practicing Data Structures & Algorithms on LeetCode.',
  'Strong analytical and problem-solving skills demonstrated through coding and chess.',
]

const EXPERIENCE_LIST = [
  {
    role: 'Web Developer',
    org: 'ACM Student Chapter',
    sub: 'Acropolis Institute of Technology & Research',
    period: '2024 – Present',
    color: '#6366f1',
    points: [
      'Contributed to the development and maintenance of technical event websites.',
      'Collaborated with team members to improve frontend functionality and user experience.',
      'Participated in technical workshops, coding activities, and community initiatives.',
    ],
  },
  {
    role: 'Web Developer',
    org: 'Acropolis Blockchain Club',
    sub: null,
    period: '2024 – Present',
    color: '#f59e0b',
    points: [
      'Designed and developed the website for the Acropolis Blockchain Club.',
      'Built responsive and user-friendly web pages for club events, team info, and community activities.',
      'Collaborated with club members to improve website functionality and user experience.',
      'Strengthened the club\'s online presence through modern web development practices.',
    ],
  },
]

function Experience() {
  return (
    <section className="py-16 px-4 sm:px-6 md:px-12" style={{ background: 'var(--surface)' }}>
      <div className="max-w-4xl mx-auto">
        <SectionLabel icon={FiCpu} label="FIELD OPERATIONS" />
        <SectionTitle>Experience</SectionTitle>

        <div className="mt-10 space-y-4">
          {EXPERIENCE_LIST.map((exp, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="p-5 sm:p-6 rounded-xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${exp.color}15`, border: `1px solid ${exp.color}30` }}>
                  <FiCpu size={18} style={{ color: exp.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <h3 className="font-bold" style={{ color: 'var(--text)' }}>{exp.role}</h3>
                    <StatusBadge status="ACTIVE" />
                  </div>
                  <div className="font-mono text-xs mb-0.5" style={{ color: exp.color }}>{exp.org}</div>
                  {exp.sub && <div className="font-mono text-xs mb-3" style={{ color: 'var(--text3)' }}>{exp.sub} · {exp.period}</div>}
                  {!exp.sub && <div className="font-mono text-xs mb-3" style={{ color: 'var(--text3)' }}>{exp.period}</div>}
                  <div className="space-y-1.5">
                    {exp.points.map(r => (
                      <div key={r} className="flex items-start gap-2">
                        <FiChevronRight size={12} style={{ color: exp.color }} className="shrink-0 mt-0.5" />
                        <span className="text-sm" style={{ color: 'var(--text3)' }}>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <div className="mt-8">
          <SectionLabel icon={FiAward} label="ACHIEVEMENTS" />
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="p-5 sm:p-6 rounded-xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <div className="space-y-2.5">
              {ACHIEVEMENTS.map((a, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: 'var(--accent)' }} />
                  <span className="text-sm" style={{ color: 'var(--text3)' }}>{a}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── WHY HIRE ME ──────────────────────────────────────────────────────────────

function WhyHireMe() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <SectionLabel icon={FiZap} label="AI EVALUATION" />
        <SectionTitle>Candidate<br />Assessment</SectionTitle>

        <div className="mt-12 p-4 sm:p-6 md:p-8 rounded-2xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <div className="flex items-start sm:items-center gap-3 mb-8 pb-6 flex-wrap" style={{ borderBottom: '1px solid var(--border)' }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.15)' }}>
              <FiCpu size={14} className="text-indigo-400" />
            </div>
            <div>
              <div className="font-mono text-xs" style={{ color: 'var(--text3)' }}>ANTHROPIC-GRADE ANALYSIS</div>
              <div className="font-semibold text-sm" style={{ color: 'var(--text)' }}>Recruitment AI · v2.4</div>
            </div>
            <div className="ml-auto font-mono text-xs" style={{ color: 'var(--success)' }}>
              <Dot color="var(--success)" pulse />PROCESSING
            </div>
          </div>

          <div className="space-y-3 mb-8">
            {EVAL.map((item, i) => (
              <motion.div key={item.label} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-4 rounded-lg"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <span className="font-mono text-sm" style={{ color: 'var(--text2)' }}>{item.label}</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1 rounded-full" style={{ background: 'rgba(16,185,129,0.2)' }}>
                    <motion.div className="h-1 rounded-full" style={{ background: 'var(--success)', width: '100%' }}
                      initial={{ width: 0 }} whileInView={{ width: '100%' }} viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.3, duration: 0.6 }} />
                  </div>
                  <span className="font-mono text-xs font-bold" style={{ color: 'var(--success)' }}>{item.status}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="p-5 rounded-xl text-center"
            style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(16,185,129,0.08))', border: '1px solid rgba(99,102,241,0.25)' }}>
            <div className="font-mono text-xs mb-2" style={{ color: 'var(--text3)' }}>FINAL VERDICT</div>
            <div className="font-black text-base sm:text-xl md:text-2xl" style={{ color: 'var(--success)' }}>
              ✓ RECOMMENDED FOR SOFTWARE ENGINEERING INTERNSHIP
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────

function Contact() {
  const links = [
    { Icon: FiMail, label: 'Email', value: 'lakshyjain2006@gmail.com', href: 'mailto:lakshyjain2006@gmail.com', color: '#6366f1' },
    { Icon: FiGithub, label: 'GitHub', value: 'github.com/lakshyjain2006-tech', href: 'https://github.com/lakshyjain2006-tech', color: '#94a3b8' },
    { Icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/lakshy-jain-b17704360', href: 'https://linkedin.com/in/lakshy-jain-b17704360', color: '#0ea5e9' },
    { Icon: FiMapPin, label: 'Location', value: 'Indore, Madhya Pradesh', href: null, color: '#f59e0b' },
  ]

  return (
    <section id="contact" className="py-20 md:py-32 px-4 sm:px-6 md:px-12" style={{ background: 'var(--surface)' }}>
      <div className="max-w-4xl mx-auto text-center">
        <SectionLabel icon={FiSend} label="COMMUNICATION CENTER" />
        <SectionTitle>Let's Build<br />Something</SectionTitle>
        <p className="mt-4 mb-12 max-w-md mx-auto text-sm" style={{ color: 'var(--text3)' }}>
          Open to internship opportunities, hackathons, and interesting engineering challenges.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {links.map(({ Icon, label, value, href, color }) => (
            <motion.div key={label} whileHover={{ scale: 1.02, borderColor: `${color}40` }}
              className="p-5 rounded-xl text-left transition-all"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              {href ? (
                <a href={href} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                    <Icon size={16} style={{ color }} />
                  </div>
                  <div>
                    <div className="font-mono text-xs mb-0.5" style={{ color: 'var(--text3)' }}>{label}</div>
                    <div className="font-medium text-sm group-hover:text-indigo-400 transition-colors" style={{ color: 'var(--text)' }}>{value}</div>
                  </div>
                  <FiExternalLink size={12} className="ml-auto" style={{ color: 'var(--text3)' }} />
                </a>
              ) : (
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                    <Icon size={16} style={{ color }} />
                  </div>
                  <div>
                    <div className="font-mono text-xs mb-0.5" style={{ color: 'var(--text3)' }}>{label}</div>
                    <div className="font-medium text-sm" style={{ color: 'var(--text)' }}>{value}</div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── INTERVIEW PANEL ──────────────────────────────────────────────────────────

function getAnswer(id) {
  const answers = {
    about: `I'm Lakshy Jain, a Computer Science Engineering student at Acropolis Institute of Technology & Research, Indore (graduating 2028). I specialize in Full Stack Development and love building real-world products involving AI, cloud technologies, and geolocation systems.\n\nCurrently I'm strengthening my Data Structures & Algorithms skills while preparing for Software Development Engineer roles. I'm an active ACM Web Developer and have shipped multiple projects including an AI-powered APK malware detection system and a blood-donation platform.`,
    projects: `Here are my key missions:\n\n🩸 Blood Bridge — Real-time blood donor matching with geolocation and AI chatbot (Node.js, MongoDB, Firebase)\n\n👁 Precisionist — AI image analysis for visually impaired users using Gemini AI with voice and multilingual support\n\n🌌 Aether Intelligence — AI-powered adaptive exam preparation for JEE Advanced, NEET, UPSC, and GATE (Next.js, TypeScript, MongoDB, Gemini AI)\n\n🎵 Spotify Clone — Full Spotify UI recreation with music playback\n\n⚡ Blinkit Clone — Modern grocery delivery platform clone`,
    skills: `Frontend: React, Tailwind CSS, Framer Motion, HTML/CSS/JS — 90%\n\nBackend: Node.js, Express.js — 80%\n\nDatabases: MongoDB, Firebase, Redis — 75%\n\nProblem Solving / DSA: Python, LeetCode — 70%\n\nAI Integration: Gemini AI — 75%\n\nTools: Git, GitHub, Vite`,
    education: `🎓 B.Tech Computer Science Engineering\nAcropolis Institute of Technology & Research\n2024 – 2028 | CGPA: 7.17\n\n📘 Class XII (CBSE): 79%\n\n📗 Class X (CBSE): 83%`,
    experience: `💼 Web Developer @ ACM Student Chapter\n2024 – Present\n• Contributed to development and maintenance of technical event websites.\n• Collaborated with team members to improve frontend functionality and UX.\n• Participated in technical workshops, coding activities, and community initiatives.\n\n💼 Web Developer @ Acropolis Blockchain Club\n2024 – Present\n• Designed and developed the Acropolis Blockchain Club website.\n• Built responsive pages for club events, team info, and community activities.\n• Strengthened the club's online presence through modern web development practices.`,
    why: `I bring a rare combination of shipping instinct and technical depth. I don't just learn technologies — I build production-grade systems with them.\n\nI've shipped Blood Bridge (geolocation + AI chatbot) and Precisionist (accessibility + multimodal AI), both solving real-world problems.\n\nI write clean, scalable code, collaborate effectively in teams, and bring a strong aesthetic sensibility to every interface I build. I'm fast, I'm hungry to learn, and I'll ship on time.`,
    goals: `Short-term: Land a high-impact Software Engineering internship where I can contribute to real products at scale.\n\nMedium-term: Master system design, distributed systems, and AI engineering. Contribute to open source.\n\nLong-term: Build products that solve meaningful problems at scale — ideally at the intersection of AI and infrastructure. Eventually start my own engineering-led company.`,
    contact: `📧 lakshyjain2006@gmail.com\n🐙 github.com/lakshyjain2006-tech\n💼 linkedin.com/in/lakshy-jain-b17704360\n📍 Indore, Madhya Pradesh, India\n\nI respond fast. Reach out anytime.`,
  }
  return answers[id] || 'Data not found in system.'
}

function InterviewPanel({ onClose }) {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Interview session initialized. Select a question below or ask me anything about Lakshy Jain.' }
  ])
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const bottomRef = useRef()

  const ask = (id, label) => {
    setMessages(m => [...m, { role: 'user', text: label }])
    setTyping(true)
    setTimeout(() => {
      setMessages(m => [...m, { role: 'ai', text: getAnswer(id) }])
      setTyping(false)
    }, 900)
  }

  const handleFreeInput = async () => {
    if (!input.trim()) return
    const q = input.trim()
    setInput('')
    setMessages(m => [...m, { role: 'user', text: q }])
    setTyping(true)
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          system: `You are an AI assistant for Lakshy Jain's portfolio. Answer questions about him concisely and professionally. Key facts: CSE student at Acropolis Institute, Indore (graduating 2028), CGPA 7.17, ACM Web Developer, built Blood Bridge, Precisionist, Aether Intelligence, MalGuard AI, Spotify Clone, Blinkit Clone. Aether Intelligence is an AI-powered adaptive exam preparation platform for JEE Advanced, NEET, UPSC, and GATE built with Next.js, TypeScript, MongoDB, and Gemini AI. Tech: React, Node.js, MongoDB, Firebase, FastAPI, Redis, Gemini AI. Email: lakshyjain2006@gmail.com`,
          messages: [{ role: 'user', content: q }],
        }),
      })
      const data = await res.json()
      const text = data.content?.find(b => b.type === 'text')?.text || 'I couldn\'t retrieve that information.'
      setMessages(m => [...m, { role: 'ai', text }])
    } catch {
      setMessages(m => [...m, { role: 'ai', text: getAnswer('about') }])
    }
    setTyping(false)
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(5,5,8,0.95)', backdropFilter: 'blur(20px)' }}>
      <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
        className="w-full max-w-3xl rounded-2xl flex flex-col overflow-hidden"
        style={{ background: 'var(--bg)', border: '1px solid var(--border)', height: 'min(95vh, 700px)', boxShadow: '0 0 80px rgba(99,102,241,0.15)' }}>

        {/* Panel header */}
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: '#ef4444' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: '#f59e0b' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: '#10b981' }} />
            </div>
            <span className="font-mono text-xs" style={{ color: 'var(--text3)' }}>AI INTERVIEW — LAKSHY JAIN</span>
            <span className="font-mono text-xs px-2 py-0.5 rounded" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--success)', border: '1px solid rgba(16,185,129,0.2)' }}>
              <Dot color="var(--success)" pulse />LIVE
            </span>
          </div>
          <button onClick={onClose} className="font-mono text-xs px-3 py-1.5 rounded transition-colors"
            style={{ color: 'var(--text3)', border: '1px solid var(--border)' }}
            onMouseEnter={e => e.target.style.color = 'var(--text-primary)'} onMouseLeave={e => e.target.style.color = 'var(--text3)'}>
            ✕ Close
          </button>
        </div>

        {/* Quick questions */}
        <div className="px-3 sm:px-5 py-3 flex gap-1.5 sm:gap-2 flex-wrap" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
          {INTERVIEW_QS.map(q => (
            <button key={q.id} onClick={() => ask(q.id, q.label)}
              className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg font-mono text-xs transition-all"
              style={{ background: 'rgba(99,102,241,0.08)', color: 'var(--accent-hover)', border: '1px solid var(--border)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.18)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.08)'; e.currentTarget.style.borderColor = 'var(--border)' }}>
              <q.icon size={11} />
              <span className="hidden sm:inline">{q.label}</span>
              <span className="sm:hidden">{q.label.split(' ').slice(0, 2).join(' ')}</span>
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {messages.map((msg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-3 rounded-xl text-sm whitespace-pre-line leading-relaxed ${
                msg.role === 'user'
                  ? 'rounded-br-sm'
                  : 'rounded-bl-sm'
              }`} style={msg.role === 'user'
                ? { background: 'rgba(99,102,241,0.2)', color: 'var(--accent3)', border: '1px solid var(--border)' }
                : { background: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }
              }>
                {msg.role === 'ai' && (
                  <div className="flex items-center gap-2 mb-2">
                    <FiCpu size={11} className="text-indigo-400" />
                    <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>AI · Lakshy's Portfolio</span>
                  </div>
                )}
                {msg.text}
              </div>
            </motion.div>
          ))}
          {typing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="px-4 py-3 rounded-xl rounded-bl-sm" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <div className="flex gap-1.5">
                  {[0, 0.2, 0.4].map(d => (
                    <motion.div key={d} className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }}
                      animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 0.9, delay: d }} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="px-5 py-4 flex gap-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleFreeInput()}
            placeholder="Ask anything about Lakshy..."
            className="flex-1 px-4 py-2.5 rounded-lg text-sm font-mono outline-none transition-all"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }} />
          <button onClick={handleFreeInput}
            className="px-4 py-2.5 rounded-lg transition-all"
            style={{ background: 'rgba(99,102,241,0.2)', color: 'var(--accent-hover)', border: '1px solid var(--border)' }}>
            <FiSend size={14} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── SECTION HELPERS ──────────────────────────────────────────────────────────

function SectionLabel({ icon: Icon, label }) {
  return (
    <motion.div initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
      className="inline-flex items-center gap-2 font-mono text-xs mb-4 px-3 py-1.5 rounded-full"
      style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid var(--border)', color: 'var(--accent)' }}>
      <Icon size={11} />
      {label}
    </motion.div>
  )
}

function SectionTitle({ children }) {
  return (
    <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-gradient leading-none">
      {children}
    </motion.h2>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-8 px-6 text-center" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="flex items-center justify-center gap-2 mb-2">
        <div className="w-px h-4" style={{ background: 'var(--text3)' }} />
        <span className="font-mono text-xs" style={{ color: 'var(--text3)' }}>LAKSHY JAIN · MISSION CONTROL · 2025</span>
        <div className="w-px h-4" style={{ background: 'var(--text3)' }} />
      </div>
      <p className="font-mono text-xs" style={{ color: 'var(--text3)' }}>BUILT WITH REACT · FRAMER MOTION · TAILWIND CSS</p>
    </footer>
  )
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [interview, setInterview] = useState(false)
  const [theme, setTheme] = useState('dark')

  const toggleTheme = () => {
    setTheme(t => {
      const next = t === 'dark' ? 'light' : 'dark'
      document.documentElement.classList.toggle('light', next === 'light')
      return next
    })
  }

  return (
    <>
      <AnimatePresence>
        {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      <AnimatePresence>
        {interview && <InterviewPanel onClose={() => setInterview(false)} />}
      </AnimatePresence>

      {loaded && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <Header onInterview={() => setInterview(true)} theme={theme} toggleTheme={toggleTheme} />
          <main>
            <Hero onInterview={() => setInterview(true)} />
            <Projects />
            <Skills />
            <Education />
            <Experience />
            <WhyHireMe />
            <Contact />
          </main>
          <Footer />
        </motion.div>
      )}
    </>
  )
}
