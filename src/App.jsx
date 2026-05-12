import { useEffect, useState } from 'react'

// ---- DATA ----
const profile = {
  name: 'Karishma Rajput',
  title: 'Full Stack Developer',
  house: 'Ravenclaw',
  tagline: 'Crafting spells in code — turning ideas into magical, scalable web experiences.',
  location: 'Mumbai, India',
  email: 'karrajput3948@gmail.com',
  phone: '+91-9619546598',
  github: 'https://github.com/karishmarajput',
  linkedin: 'https://www.linkedin.com/in/karishma-rajput-598105142/',
}

const about = `Full Stack Developer with 1+ year of production experience designing and shipping scalable web applications using Node.js, Angular, .NET, and PostgreSQL. Skilled in building responsive UIs, REST APIs, and distributed backend services — delivered 70–80% API performance gains and authored an IEEE-published research paper. A relentless learner with a passion for clean architecture, end-to-end ownership, and the kind of code that feels almost magical.`

const skills = [
  { house: 'Charms', items: ['JavaScript', 'TypeScript', 'Python', 'C#', 'SQL', 'HTML', 'CSS'] },
  { house: 'Transfiguration', items: ['Angular', 'React', 'RxJS', 'Node.js', 'Express', '.NET', 'REST APIs', 'Microservices'] },
  { house: 'Potions', items: ['PostgreSQL', 'MongoDB', 'InfluxDB', 'RabbitMQ'] },
  { house: 'Astronomy', items: ['AWS', 'Google Cloud', 'Digital Ocean', 'Docker', 'CI/CD', 'Git/GitHub'] },
  { house: 'Defence Against Bugs', items: ['Jest', 'Cypress', 'Karma', 'xUnit', 'Postman', 'Agile/Scrum'] },
  { house: 'Ancient Runes', items: ['Blockchain', 'Solidity', 'Truffle', 'TensorFlow', 'PyTorch'] },
]

const experience = [
  {
    company: 'Hezky Tech LLP',
    role: 'Full Stack Developer',
    period: 'May 2025 – Present',
    points: [
      'Architected and maintained Hezky, a real-time monitoring platform built on Node.js, Angular, InfluxDB, PostgreSQL, and RabbitMQ — ingesting and visualizing telemetry (temperature, humidity, illuminance) across manufacturing, logistics, and storage workflows.',
      'Engineered an end-to-end logistics tracking solution with interactive dashboards, live truck tracking on maps, and automated alarm workflows with siren alerts to immediately surface incidents.',
      'Optimized backend APIs using cron-driven batch jobs, query tuning, and parallel processing via round-robin batching — reducing response times by 70–80%.',
    ],
  },
  {
    company: 'nVent Thermal India Private Limited',
    role: 'Full Stack Developer · Trainee Technologist',
    period: 'Jul 2024 – Mar 2025',
    points: [
      'Developed and maintained features for TracerLync, a large-scale industrial heat-tracing software, using Angular, .NET, Jest, Cypress, and Karma.',
      'Shipped production features that improved overall system performance by 20% and enhanced end-user usability.',
      'Partnered with cross-functional teams (QA, product, backend) to triage and resolve critical bugs, improving release stability across the product.',
    ],
  },
  {
    company: 'ComUnus Technologies Pvt Ltd',
    role: 'Angular Developer · Intern',
    period: 'Jun 2023 – Jul 2023',
    points: [
      'Integrated REST APIs into an Angular-based web application, optimizing performance and data handling.',
      'Collaborated with senior developers to apply best coding practices and ensure scalable, maintainable architecture.',
    ],
  },
]

const projects = [
  {
    name: 'Verifier',
    tagline: 'Blockchain Certificate Generation & Verification',
    description:
      'A PDF-based blockchain certificate system using Solidity smart contracts (deployed via Truffle) and a Node.js REST API. Cut fraud by 80% and processing time by 50%. Supports QR-based PDF verification, bulk generation, and on-demand regeneration.',
    stack: ['Truffle', 'Solidity', 'Node.js', 'React', 'MongoDB'],
    link: 'https://github.com/karishmarajput/Cloud_6',
    badge: 'SIH Grand Finalist · IEEE Published',
  },
  {
    name: 'KindNet',
    tagline: 'AI-Powered Cyberbullying Prevention Chat',
    description:
      'A prototype chat application leveraging deep learning ensemble models to detect and intercept offensive language in real time. Automated moderation issues warnings and temporarily blocks users after 3 strikes. Achieved 94% detection accuracy.',
    stack: ['Python', 'TensorFlow', 'PyTorch', 'Node.js', 'React', 'MongoDB'],
    link: 'https://github.com/karishmarajput/kindNet',
    badge: '94% detection accuracy',
  },
  {
    name: 'Mazeo',
    tagline: 'Algorithm Visualizer · Maze Generator & Solver',
    description:
      'An interactive web app that procedurally generates mazes and visualizes the solution path step-by-step using a Depth-First Search algorithm, rendered on HTML5 Canvas with adjustable size and animation speed.',
    stack: ['JavaScript', 'HTML5 Canvas', 'CSS'],
    link: 'https://github.com/karishmarajput/Mazeo',
    badge: 'DFS Visualizer',
  },
]

const achievements = [
  {
    title: 'Smart India Hackathon — Grand Finalist',
    when: 'Dec 2023',
    detail:
      'Represented project "Verifier: Certificate Generation and Verification using Blockchain" at the SIH Grand Finale, MIT Jaipur. Attended a 5-day SIH IDE bootcamp at NIT Goa on entrepreneurship and scaling ventures.',
  },
  {
    title: 'IEEE Publication',
    when: 'Dec 2023',
    detail:
      'Co-authored "Marksheet Generation and Verification using Blockchain" — published in IEEE. DOI: 10.1109/ICAST59062.2023.10455038',
  },
  {
    title: 'B.E. Computer Engineering (Honors in Cyber Security)',
    when: '2020 – 2024',
    detail:
      'Fr. C Rodrigues Institute of Technology, Mumbai University. CGPA: 9.42 / 10.',
  },
]

// ---- COMPONENTS ----
function Stars() {
  // Render once-randomized stars for the night-sky backdrop
  const [stars] = useState(() =>
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 6,
      duration: Math.random() * 4 + 3,
    })),
  )
  return (
    <div className="sky" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

function SnitchLogo({ size = 28 }) {
  return (
    <svg
      className="snitch-logo"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="snitchBall" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="55%" stopColor="#f5d76e" />
          <stop offset="100%" stopColor="#8a6d1e" />
        </radialGradient>
        <linearGradient id="snitchWing" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#f5e6c8" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#cfc1a2" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <g className="snitch-wing snitch-wing-left">
        <path
          d="M30 32 C 18 22, 6 22, 2 30 C 10 30, 18 30, 28 34 Z"
          fill="url(#snitchWing)"
          stroke="#8a6d1e"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <path
          d="M30 32 C 18 30, 8 32, 4 38 C 12 36, 20 36, 28 36 Z"
          fill="url(#snitchWing)"
          opacity="0.7"
          stroke="#8a6d1e"
          strokeWidth="0.6"
        />
      </g>
      <g className="snitch-wing snitch-wing-right">
        <path
          d="M34 32 C 46 22, 58 22, 62 30 C 54 30, 46 30, 36 34 Z"
          fill="url(#snitchWing)"
          stroke="#8a6d1e"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <path
          d="M34 32 C 46 30, 56 32, 60 38 C 52 36, 44 36, 36 36 Z"
          fill="url(#snitchWing)"
          opacity="0.7"
          stroke="#8a6d1e"
          strokeWidth="0.6"
        />
      </g>
      <circle cx="32" cy="34" r="11" fill="url(#snitchBall)" stroke="#5a3b09" strokeWidth="1" />
      <path d="M22 34 Q 32 28, 42 34" fill="none" stroke="#8a6d1e" strokeWidth="0.8" opacity="0.7" />
      <path d="M22 35 Q 32 41, 42 35" fill="none" stroke="#8a6d1e" strokeWidth="0.8" opacity="0.7" />
      <circle cx="28" cy="30" r="2.5" fill="#fff7d6" opacity="0.85" />
    </svg>
  )
}

function Nav() {
  return (
    <nav className="nav">
      <a href="#top" className="nav-brand">
        <SnitchLogo size={26} />
        <span>K.R.</span>
      </a>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Spellbook</a>
        <a href="#experience">Journey</a>
        <a href="#projects">Creations</a>
        <a href="#achievements">Honours</a>
        <a href="#contact">Owl Post</a>
      </div>
    </nav>
  )
}

function HeroDecorations() {
  // SVG paths for owl and wand silhouettes - decorative only
  const Owl = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 64 64" aria-hidden="true">
      {/* Stylized owl silhouette */}
      <g fill="currentColor">
        {/* Wings spread */}
        <path d="M32 18 C20 16, 10 22, 6 32 C 14 30, 22 30, 32 32 Z" opacity="0.85" />
        <path d="M32 18 C44 16, 54 22, 58 32 C 50 30, 42 30, 32 32 Z" opacity="0.85" />
        {/* Body */}
        <ellipse cx="32" cy="34" rx="10" ry="14" />
        {/* Head */}
        <circle cx="32" cy="22" r="9" />
        {/* Ear tufts */}
        <path d="M24 16 L22 12 L27 15 Z" />
        <path d="M40 16 L42 12 L37 15 Z" />
        {/* Eyes (negative space) */}
        <circle cx="28" cy="22" r="2.2" fill="#0a0c1f" />
        <circle cx="36" cy="22" r="2.2" fill="#0a0c1f" />
        <circle cx="28" cy="22" r="0.8" fill="currentColor" />
        <circle cx="36" cy="22" r="0.8" fill="currentColor" />
        {/* Beak */}
        <path d="M32 24 L30 27 L34 27 Z" fill="#0a0c1f" />
        {/* Feet */}
        <path d="M28 47 L28 50 M30 47 L30 50 M34 47 L34 50 M36 47 L36 50" stroke="currentColor" strokeWidth="1" />
      </g>
    </svg>
  )

  const Wand = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 120 12" aria-hidden="true">
      <defs>
        <linearGradient id="wandGrad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#5a3b1a" />
          <stop offset="55%" stopColor="#8a5a26" />
          <stop offset="100%" stopColor="#2a1c0a" />
        </linearGradient>
      </defs>
      {/* Wand body - tapered */}
      <path d="M2 6 Q 30 4, 70 5 Q 100 6, 118 8 L 118 7 Q 100 5, 70 4 Q 30 3, 2 5 Z" fill="url(#wandGrad)" />
      {/* Handle bulge */}
      <ellipse cx="6" cy="6" rx="5" ry="3" fill="#3a2510" />
      {/* Tip glow */}
      <circle cx="118" cy="6" r="2.5" fill="#f5d76e" opacity="0.85" />
      <circle cx="118" cy="6" r="5" fill="#f5d76e" opacity="0.2" />
    </svg>
  )

  const Hallows = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 64 64" aria-hidden="true">
      {/* Deathly Hallows symbol - triangle, line, circle */}
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M32 8 L56 50 L8 50 Z" />
        <line x1="32" y1="8" x2="32" y2="50" />
        <circle cx="32" cy="34" r="10" />
      </g>
    </svg>
  )

  return (
    <div className="hero-decor" aria-hidden="true">
      <Owl className="decor decor-owl owl-1" />
      <Owl className="decor decor-owl owl-2" />
      <Owl className="decor decor-owl owl-3" />
      <Wand className="decor decor-wand wand-1" />
      <Wand className="decor decor-wand wand-2" />
      <Hallows className="decor decor-hallows" />
      {/* Floating sparkles */}
      <span className="sparkle sp-1">✦</span>
      <span className="sparkle sp-2">✧</span>
      <span className="sparkle sp-3">✦</span>
      <span className="sparkle sp-4">✧</span>
    </div>
  )
}

function Hero() {
  return (
    <header id="top" className="hero">
      <HeroDecorations />
      <div className="hero-inner">
        <p className="overline">⟡ The Order of Code ⟡</p>
        <h1 className="hero-title">{profile.name}</h1>
        <h2 className="hero-sub">{profile.title}</h2>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#projects">View My Creations</a>
          <a className="btn btn-ghost" href={`mailto:${profile.email}`}>Send an Owl</a>
        </div>
        <div className="hero-meta">
          <span>📍 {profile.location}</span>
          <span>·</span>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <span>·</span>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="scroll-indicator" aria-hidden="true">
        <span>scroll</span>
        <div className="wand-line" />
      </div>
    </header>
  )
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="section-head">
        <p className="eyebrow">{eyebrow}</p>
        <h3 className="section-title">{title}</h3>
        <div className="divider"><span>✦</span></div>
      </div>
      {children}
    </section>
  )
}

function About() {
  return (
    <Section id="about" eyebrow="Chapter I" title="About the Witch Behind the Wand">
      <div className="about-card">
        <p>{about}</p>
        <div className="about-stats">
          <div><strong>1+</strong><span>Years shipping production</span></div>
          <div><strong>9.42</strong><span>CGPA · B.E. CompE (Honours)</span></div>
          <div><strong>70–80%</strong><span>API performance gains</span></div>
          <div><strong>IEEE</strong><span>Published research</span></div>
        </div>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Chapter II" title="The Spellbook">
      <div className="grid skills-grid">
        {skills.map((s) => (
          <div key={s.house} className="card skill-card">
            <h4>{s.house}</h4>
            <ul>
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Chapter III" title="My Journey Through the Realm">
      <div className="timeline">
        {experience.map((e, idx) => (
          <article key={e.company} className="timeline-item">
            <div className="timeline-marker" aria-hidden="true">{idx + 1}</div>
            <div className="card timeline-card">
              <header className="timeline-head">
                <div>
                  <h4>{e.company}</h4>
                  <p className="role">{e.role}</p>
                </div>
                <span className="period">{e.period}</span>
              </header>
              <ul>
                {e.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Chapter IV" title="Magical Creations">
      <div className="grid projects-grid">
        {projects.map((p) => (
          <article key={p.name} className="card project-card">
            <div className="project-head">
              <h4>{p.name}</h4>
              {p.badge && <span className="badge">{p.badge}</span>}
            </div>
            <p className="project-tagline">{p.tagline}</p>
            <p className="project-desc">{p.description}</p>
            <div className="stack">
              {p.stack.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <a className="link-arrow" href={p.link} target="_blank" rel="noreferrer">
              View on GitHub →
            </a>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Achievements() {
  return (
    <Section id="achievements" eyebrow="Chapter V" title="Order of Merit">
      <div className="grid achievements-grid">
        {achievements.map((a) => (
          <div key={a.title} className="card achievement-card">
            <span className="achievement-when">{a.when}</span>
            <h4>{a.title}</h4>
            <p>{a.detail}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Final Chapter" title="Send an Owl">
      <div className="contact-card">
        <p className="contact-lead">
          Have a project that needs a touch of magic? An opportunity to discuss?
          The owls are always listening.
        </p>
        <div className="contact-links">
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>✉ {profile.email}</a>
          <a className="btn btn-ghost" href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>☎ {profile.phone}</a>
        </div>
        <div className="contact-socials">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <span>·</span>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>⚯ Crafted with React, code, and a sprinkle of magic ⚯</p>
      <p>© {new Date().getFullYear()} {profile.name}. All wands reserved.</p>
    </footer>
  )
}

export default function App() {
  // Smooth-scroll reveal on intersection
  useEffect(() => {
    const els = document.querySelectorAll('.section, .card, .timeline-item')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="app">
      <Stars />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
