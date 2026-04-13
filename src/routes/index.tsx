import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

// Floating shape
function FloatingShape({ size, color, top, left, delay, duration, shape }: {
  size: number, color: string, top: string, left: string, delay: number, duration: number, shape: 'circle' | 'square' | 'triangle'
}) {
  const borderRadius = shape === 'circle' ? '50%' : shape === 'square' ? '4px' : '0'
  return (
    <div style={{
      position: 'absolute',
      width: size,
      height: size,
      top,
      left,
      background: `${color}20`,
      border: `1px solid ${color}60`,
      borderRadius,
      animation: `float ${duration}s ease-in-out ${delay}s infinite`,
      clipPath: shape === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : undefined,
      zIndex: 0,
      pointerEvents: 'none',
    }} />
  )
}

// Skill card with flip
function SkillCard({ skill, icon, description, level, color }: {
  skill: string, icon: string, description: string, level: number, color: string
}) {
  return (
    <div className="flip-card" style={{ width: '100%', height: 200 }}>
      <div className="flip-card-inner" style={{ width: '100%', height: '100%' }}>
        {/* Front */}
        <div className="flip-card-front glass" style={{
          width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          borderRadius: 16,
          border: `1px solid ${color}40`,
          gap: 12,
          cursor: 'pointer',
        }}>
          <div style={{ fontSize: 48 }}>{icon}</div>
          <div style={{ fontWeight: 700, fontSize: 16, color: '#e2e8f0' }}>{skill}</div>
          <div style={{
            width: 40, height: 3, borderRadius: 2,
            background: `linear-gradient(90deg, ${color}, transparent)`
          }} />
        </div>
        {/* Back */}
        <div className="flip-card-back glass" style={{
          width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          borderRadius: 16,
          border: `1px solid ${color}60`,
          padding: 20,
          gap: 12,
          background: `linear-gradient(135deg, ${color}10, transparent)`,
          cursor: 'pointer',
        }}>
          <div style={{ color, fontWeight: 700, fontSize: 14 }}>{skill}</div>
          <div style={{ color: '#94a3b8', fontSize: 13, textAlign: 'center', lineHeight: 1.5 }}>{description}</div>
          <div style={{ width: '100%', height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3 }}>
            <div style={{
              width: `${level}%`, height: '100%', borderRadius: 3,
              background: `linear-gradient(90deg, ${color}, ${color}80)`,
              boxShadow: `0 0 10px ${color}60`
            }} />
          </div>
          <div style={{ color, fontSize: 12 }}>{level}% Proficiency</div>
        </div>
      </div>
    </div>
  )
}

// Tilt card for projects
function TiltCard({ project }: { project: { title: string, category: string, description: string, tags: string[], color: string, icon: string } }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [cardTransform, setCardTransform] = useState('')
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rotateX = (y - 0.5) * -20
    const rotateY = (x - 0.5) * 20
    setCardTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`)
    setGlowPos({ x: x * 100, y: y * 100 })
  }

  const handleMouseLeave = () => {
    setCardTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: cardTransform,
        transition: 'transform 0.1s ease',
        transformStyle: 'preserve-3d',
        position: 'relative',
        borderRadius: 20,
        overflow: 'hidden',
        cursor: 'pointer',
        background: 'rgba(255,255,255,0.03)',
        border: `1px solid ${project.color}30`,
      }}
    >
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${project.color}20 0%, transparent 70%)`,
        transition: 'background 0.1s ease',
      }} />
      <div style={{ padding: 32, position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>{project.icon}</div>
        <div style={{
          display: 'inline-block', padding: '4px 12px', borderRadius: 999,
          background: `${project.color}20`, color: project.color,
          fontSize: 11, fontWeight: 600, letterSpacing: 2, marginBottom: 12,
          textTransform: 'uppercase' as const,
        }}>{project.category}</div>
        <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12, color: '#e2e8f0' }}>{project.title}</h3>
        <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{project.description}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 8 }}>
          {project.tags.map(tag => (
            <span key={tag} style={{
              padding: '4px 12px', borderRadius: 999,
              border: `1px solid ${project.color}40`, color: project.color,
              fontSize: 12, fontWeight: 500
            }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

// Service card (holographic)
function ServiceCard({ service }: { service: { icon: string, title: string, description: string, features: string[] } }) {
  return (
    <div className="holo-card" style={{
      borderRadius: 20,
      padding: 32,
      position: 'relative',
      overflow: 'hidden',
      border: '1px solid rgba(0,255,255,0.2)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    }}
    onMouseEnter={e => {
      (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-8px)'
      ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 20px 60px rgba(0,255,255,0.2)'
    }}
    onMouseLeave={e => {
      (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
      ;(e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
    }}>
      <div style={{ position: 'absolute', top: 0, right: 0, width: 100, height: 100,
        background: 'radial-gradient(circle, rgba(0,255,255,0.1) 0%, transparent 70%)',
        borderRadius: '0 20px 0 100%' }} />
      <div style={{ fontSize: 48, marginBottom: 16 }}>{service.icon}</div>
      <h3 style={{ fontSize: 20, fontWeight: 700, color: '#e2e8f0', marginBottom: 12 }}>{service.title}</h3>
      <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{service.description}</p>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {service.features.map(f => (
          <li key={f} style={{ color: '#64748b', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: '#00ffff', fontSize: 16 }}>→</span> {f}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Home() {
  const [loaded, setLoaded] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [dotPos, setDotPos] = useState({ x: 0, y: 0 })
  const [activeNav, setActiveNav] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const dotRef = useRef({ x: 0, y: 0 })
  const animFrameRef = useRef<number>(0)
  const cursorPosRef = useRef({ x: 0, y: 0 })

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2500)
    return () => clearTimeout(timer)
  }, [])

  // Custom cursor
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorPosRef.current = { x: e.clientX, y: e.clientY }
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', onMove)
    const animateDot = () => {
      dotRef.current.x += (cursorPosRef.current.x - dotRef.current.x) * 0.15
      dotRef.current.y += (cursorPosRef.current.y - dotRef.current.y) * 0.15
      setDotPos({ x: dotRef.current.x, y: dotRef.current.y })
      animFrameRef.current = requestAnimationFrame(animateDot)
    }
    animFrameRef.current = requestAnimationFrame(animateDot)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  // Scroll animations
  useEffect(() => {
    if (!loaded) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, { threshold: 0.1 })
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [loaded])

  // Active nav on scroll
  useEffect(() => {
    const sections = ['home', 'skills', 'projects', 'about', 'services', 'contact']
    const onScroll = () => {
      const scrollY = window.scrollY + 100
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
          setActiveNav(id)
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  const skills = [
    { skill: 'Video Editing', icon: '🎬', description: 'Professional video editing with seamless cuts, transitions, and storytelling.', level: 98, color: '#00ffff' },
    { skill: 'Motion Graphics', icon: '✨', description: 'Dynamic motion graphics and animated typography that captivate audiences.', level: 92, color: '#a855f7' },
    { skill: 'Color Grading', icon: '🎨', description: 'Cinematic color grading to set the perfect mood for any project.', level: 95, color: '#ec4899' },
    { skill: 'VFX & Compositing', icon: '⚡', description: 'Visual effects and compositing for cinematic and commercial productions.', level: 88, color: '#f59e0b' },
    { skill: '3D Animation', icon: '🌀', description: 'Creating immersive 3D animations and visual experiences.', level: 85, color: '#10b981' },
    { skill: 'Sound Design', icon: '🎵', description: 'Audio mixing, sound effects, and music synchronization.', level: 90, color: '#6366f1' },
    { skill: 'Thumbnail Design', icon: '🖼️', description: 'Eye-catching thumbnails that drive clicks and engagement.', level: 94, color: '#00ffff' },
    { skill: 'Brand Identity', icon: '💎', description: 'Cohesive brand visual identities and style guides.', level: 87, color: '#a855f7' },
  ]

  const projects = [
    { title: 'Cinematic Brand Reel', category: 'Commercial', description: 'A stunning brand video for a luxury fashion house featuring cinematic color grading and dynamic motion graphics.', tags: ['Color Grading', 'Motion Graphics', '4K'], color: '#00ffff', icon: '🎥' },
    { title: 'YouTube Channel Trailer', category: 'YouTube', description: 'High-energy channel trailer that increased subscriber conversion rate by 340% for a tech creator.', tags: ['Video Editing', 'VFX', 'Sound Design'], color: '#a855f7', icon: '▶️' },
    { title: 'Product Launch Campaign', category: 'Commercial', description: 'Multi-platform video campaign for a tech product launch with 3D product animations.', tags: ['3D Animation', 'VFX', 'Color Grading'], color: '#ec4899', icon: '🚀' },
    { title: 'Music Video Production', category: 'Music', description: 'Full music video production with VFX compositing and cinematic storytelling for an indie artist.', tags: ['VFX', 'Color Grading', 'Motion Graphics'], color: '#f59e0b', icon: '🎵' },
    { title: 'Social Media Package', category: 'Social Media', description: 'Complete social media content package with 50+ animated posts and story templates.', tags: ['Motion Graphics', 'Thumbnail Design', 'Branding'], color: '#10b981', icon: '📱' },
    { title: 'Documentary Edit', category: 'Documentary', description: 'Award-winning documentary about environmental conservation, handling 200+ hours of footage.', tags: ['Video Editing', 'Color Grading', 'Sound Design'], color: '#6366f1', icon: '🎞️' },
  ]

  const services = [
    { icon: '🎬', title: 'Video Production', description: 'End-to-end video production from concept to final delivery with cinematic quality.', features: ['4K/8K Editing', 'Color Grading', 'Sound Mixing', 'Fast Delivery'] },
    { icon: '✨', title: 'Motion Graphics', description: 'Custom animated graphics, titles, and visual elements for any medium.', features: ['Logo Animation', 'Kinetic Typography', 'UI Animations', 'Icon Design'] },
    { icon: '📺', title: 'Brand Videos', description: 'Compelling brand stories that connect with your audience and drive results.', features: ['Brand Storytelling', 'Corporate Videos', 'Product Showcases', 'Testimonials'] },
    { icon: '📱', title: 'Social Media Content', description: 'Platform-optimized content for Instagram, TikTok, YouTube and more.', features: ['Reels & Shorts', 'Stories Templates', 'Thumbnail Design', 'Content Strategy'] },
    { icon: '▶️', title: 'YouTube Content', description: 'Professional YouTube videos optimized for watch time and audience retention.', features: ['Channel Trailers', 'Episode Editing', 'Thumbnails', 'End Screens'] },
    { icon: '📡', title: 'Commercial Ads', description: 'High-impact commercial advertisements for TV, digital, and streaming platforms.', features: ['TV Commercials', 'Pre-roll Ads', 'Product Demos', 'Testimonial Ads'] },
  ]

  const timeline = [
    { year: '2018', title: 'Started Journey', desc: 'Began freelancing with basic video editing for local businesses.' },
    { year: '2019', title: 'Mastered Motion', desc: 'Deep-dived into motion graphics and After Effects mastery.' },
    { year: '2020', title: 'First Big Client', desc: 'Landed first major brand deal with a Fortune 500 company.' },
    { year: '2021', title: 'VFX Specialization', desc: 'Expanded skills into visual effects and compositing.' },
    { year: '2022', title: '100+ Projects', desc: 'Crossed 100 successful project deliveries across 20+ countries.' },
    { year: '2024', title: 'Industry Recognition', desc: 'Award-winning work recognized by international film festivals.' },
  ]

  const categories = ['All', 'Commercial', 'YouTube', 'Music', 'Social Media', 'Documentary']
  const filteredProjects = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter)
  const navItems = ['home', 'skills', 'projects', 'about', 'services', 'contact']

  return (
    <>
      {/* Custom Cursor */}
      <div className="custom-cursor" style={{ left: cursorPos.x, top: cursorPos.y }} />
      <div className="custom-cursor-dot" style={{ left: dotPos.x, top: dotPos.y }} />

      {/* Loading Screen */}
      <div className={`loading-screen ${loaded ? 'hidden' : ''}`}>
        <div style={{ perspective: 300 }}>
          <div className="loading-cube">
            <div className="loading-cube-face front" />
            <div className="loading-cube-face back" />
            <div className="loading-cube-face left" />
            <div className="loading-cube-face right" />
            <div className="loading-cube-face top" />
            <div className="loading-cube-face bottom" />
          </div>
        </div>
        <div style={{ marginTop: 40, color: '#00ffff', fontWeight: 700, fontSize: 20, letterSpacing: 4 }}>
          VIJAY DEV EDITS
        </div>
        <div style={{ color: '#475569', fontSize: 13, marginTop: 8, letterSpacing: 2 }}>LOADING...</div>
      </div>

      {/* Navigation */}
      <nav className="glass" style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '16px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div className="gradient-text" style={{ fontWeight: 800, fontSize: 20, letterSpacing: 2 }}>
          VDE
        </div>
        <div className="desktop-nav" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {navItems.map(item => (
            <button key={item} onClick={() => scrollTo(item)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '8px 16px', borderRadius: 8,
              color: activeNav === item ? '#00ffff' : '#94a3b8',
              fontWeight: activeNav === item ? 700 : 500,
              fontSize: 14, textTransform: 'capitalize',
              transition: 'color 0.3s ease',
              borderBottom: activeNav === item ? '2px solid #00ffff' : '2px solid transparent',
            }}>{item.charAt(0).toUpperCase() + item.slice(1)}</button>
          ))}
          <button onClick={() => scrollTo('contact')} style={{
            background: 'linear-gradient(135deg, #00ffff, #a855f7)',
            border: 'none', cursor: 'pointer',
            padding: '10px 24px', borderRadius: 30,
            color: '#0a0a0f', fontWeight: 700, fontSize: 14,
            marginLeft: 8,
          }}>Hire Me</button>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="mobile-menu-btn" style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: '#00ffff', fontSize: 24, display: 'none',
        }}>☰</button>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="glass" style={{
          position: 'fixed', top: 70, left: 16, right: 16, zIndex: 999,
          borderRadius: 16, padding: 20,
          display: 'flex', flexDirection: 'column', gap: 8,
        }}>
          {navItems.map(item => (
            <button key={item} onClick={() => scrollTo(item)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '12px 16px', borderRadius: 8, textAlign: 'left',
              color: '#e2e8f0', fontSize: 16, textTransform: 'capitalize',
            }}>{item.charAt(0).toUpperCase() + item.slice(1)}</button>
          ))}
        </div>
      )}

      <main>
        {/* HERO */}
        <section id="home" style={{
          minHeight: '100vh', position: 'relative', overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'radial-gradient(ellipse at center, #0f0f2a 0%, #0a0a0f 70%)',
        }}>
          <FloatingShape size={80} color="#00ffff" top="15%" left="8%" delay={0} duration={6} shape="circle" />
          <FloatingShape size={50} color="#a855f7" top="20%" left="85%" delay={1} duration={8} shape="square" />
          <FloatingShape size={60} color="#ec4899" top="70%" left="10%" delay={2} duration={7} shape="triangle" />
          <FloatingShape size={40} color="#00ffff" top="75%" left="88%" delay={0.5} duration={5} shape="circle" />
          <FloatingShape size={100} color="#a855f7" top="40%" left="5%" delay={1.5} duration={9} shape="square" />
          <FloatingShape size={35} color="#ec4899" top="50%" left="92%" delay={3} duration={6} shape="circle" />
          <FloatingShape size={70} color="#f59e0b" top="85%" left="50%" delay={2} duration={8} shape="square" />
          <FloatingShape size={45} color="#10b981" top="10%" left="50%" delay={1} duration={7} shape="triangle" />
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: `linear-gradient(rgba(0,255,255,0.03) 1px, transparent 1px),linear-gradient(90deg, rgba(0,255,255,0.03) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }} />
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: 600, height: 600,
            background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{ textAlign: 'center', position: 'relative', zIndex: 1, padding: '0 20px' }}>
            <div style={{
              display: 'inline-block', padding: '6px 20px', borderRadius: 999,
              border: '1px solid rgba(0,255,255,0.4)', color: '#00ffff',
              fontSize: 12, fontWeight: 600, letterSpacing: 4, marginBottom: 32,
              animation: 'slideInUp 0.8s ease forwards',
            }}>✦ CREATIVE FREELANCER ✦</div>
            <h1 style={{
              fontSize: 'clamp(48px, 10vw, 120px)', fontWeight: 900, letterSpacing: '-2px',
              lineHeight: 1, marginBottom: 24,
              background: 'linear-gradient(135deg, #ffffff 0%, #00ffff 40%, #a855f7 70%, #ec4899 100%)',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent',
              animation: 'gradientShift 4s ease infinite, slideInUp 0.8s ease 0.2s both',
            }}>VIJAY<br />DEV EDITS</h1>
            <p style={{
              fontSize: 'clamp(16px, 2.5vw, 22px)', color: '#94a3b8', marginBottom: 48,
              animation: 'slideInUp 0.8s ease 0.4s both', letterSpacing: 2,
            }}>Video Editor · Motion Designer · Visual Storyteller</p>
            <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', animation: 'slideInUp 0.8s ease 0.6s both' }}>
              <button onClick={() => scrollTo('projects')} style={{
                padding: '16px 40px', borderRadius: 50,
                background: 'linear-gradient(135deg, #00ffff, #a855f7)',
                border: 'none', cursor: 'pointer', color: '#0a0a0f', fontWeight: 800, fontSize: 16,
                boxShadow: '0 0 30px rgba(0,255,255,0.4)', transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={e => { const b = e.currentTarget as HTMLButtonElement; b.style.transform = 'translateY(-3px) scale(1.05)'; b.style.boxShadow = '0 0 50px rgba(0,255,255,0.7)' }}
              onMouseLeave={e => { const b = e.currentTarget as HTMLButtonElement; b.style.transform = 'translateY(0) scale(1)'; b.style.boxShadow = '0 0 30px rgba(0,255,255,0.4)' }}>
                View My Work
              </button>
              <button onClick={() => scrollTo('contact')} style={{
                padding: '16px 40px', borderRadius: 50, background: 'transparent',
                border: '2px solid #00ffff', cursor: 'pointer', color: '#00ffff', fontWeight: 700, fontSize: 16,
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = 'rgba(0,255,255,0.1)'; b.style.boxShadow = '0 0 30px rgba(0,255,255,0.3)' }}
              onMouseLeave={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = 'transparent'; b.style.boxShadow = 'none' }}>
                Let's Talk
              </button>
            </div>
            <div style={{ display: 'flex', gap: 48, justifyContent: 'center', marginTop: 80, flexWrap: 'wrap', animation: 'slideInUp 0.8s ease 0.8s both' }}>
              {[['150+', 'Projects Done'], ['50+', 'Happy Clients'], ['6+', 'Years Experience'], ['15+', 'Awards Won']].map(([num, label]) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <div className="gradient-text" style={{ fontSize: 40, fontWeight: 800 }}>{num}</div>
                  <div style={{ color: '#475569', fontSize: 13, letterSpacing: 1 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div onClick={() => scrollTo('skills')} style={{
            position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
            cursor: 'pointer', animation: 'float 2s ease-in-out infinite',
          }}>
            <div style={{ color: '#475569', fontSize: 12, letterSpacing: 2 }}>SCROLL</div>
            <div style={{ width: 30, height: 50, border: '2px solid rgba(0,255,255,0.3)', borderRadius: 15, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: 6 }}>
              <div style={{ width: 6, height: 10, background: '#00ffff', borderRadius: 3, animation: 'float 1.5s ease-in-out infinite' }} />
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" style={{ padding: '120px 40px', background: 'linear-gradient(180deg, #0a0a0f 0%, #0f0f1a 100%)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div className="reveal" style={{ textAlign: 'center', marginBottom: 80 }}>
              <span className="section-badge">Skills</span>
              <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, marginTop: 16 }}>
                My <span className="gradient-text">Expertise</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: 18, marginTop: 16, maxWidth: 500, margin: '16px auto 0' }}>
                Hover over each card to discover my skills and proficiency levels
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 24 }}>
              {skills.map((skill, i) => (
                <div key={skill.skill} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                  <SkillCard {...skill} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ padding: '120px 40px', background: '#0a0a0f', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -200, left: -200, width: 600, height: 600, background: 'radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div className="reveal" style={{ textAlign: 'center', marginBottom: 60 }}>
              <span className="section-badge">Portfolio</span>
              <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, marginTop: 16 }}>
                Featured <span className="gradient-text">Work</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: 18, marginTop: 16 }}>Move your mouse over the cards for an immersive 3D experience</p>
            </div>
            <div className="reveal" style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 60, flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveFilter(cat)} style={{
                  padding: '10px 24px', borderRadius: 30,
                  background: activeFilter === cat ? 'linear-gradient(135deg, #00ffff, #a855f7)' : 'transparent',
                  border: '1px solid rgba(0,255,255,0.3)',
                  color: activeFilter === cat ? '#0a0a0f' : '#94a3b8',
                  fontWeight: activeFilter === cat ? 700 : 500,
                  fontSize: 14, cursor: 'pointer', transition: 'all 0.3s ease',
                }}>{cat}</button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
              {filteredProjects.map((project, i) => (
                <div key={project.title} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                  <TiltCard project={project} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" style={{ padding: '120px 40px', background: 'linear-gradient(180deg, #0a0a0f 0%, #0f0f1a 100%)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div className="reveal" style={{ textAlign: 'center', marginBottom: 80 }}>
              <span className="section-badge">About</span>
              <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, marginTop: 16 }}>
                The Story <span className="gradient-text">Behind</span> the Work
              </h2>
            </div>
            <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
              <div className="reveal-left">
                <div style={{ marginBottom: 40 }}>
                  <div style={{
                    width: 280, height: 280, borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(0,255,255,0.1), rgba(168,85,247,0.1))',
                    border: '2px solid rgba(0,255,255,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 100, position: 'relative', margin: '0 auto',
                    boxShadow: '0 0 60px rgba(0,255,255,0.2)',
                    animation: 'pulse-glow 3s ease-in-out infinite',
                  }}>
                    🎬
                    {[{ icon: '✨', delay: 0 }, { icon: '🎨', delay: 2 }, { icon: '🎵', delay: 4 }].map((orb, i) => (
                      <div key={i} style={{
                        position: 'absolute', top: '50%', left: '50%', fontSize: 24,
                        animation: `orbit ${6 + i}s linear ${orb.delay}s infinite`,
                        transformOrigin: '0 0', marginLeft: -12, marginTop: -12,
                      }}>{orb.icon}</div>
                    ))}
                  </div>
                </div>
                <h3 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16, color: '#e2e8f0' }}>Hi, I'm Vijay! 👋</h3>
                <p style={{ color: '#94a3b8', lineHeight: 1.8, fontSize: 16, marginBottom: 20 }}>
                  A passionate video editor and motion designer with over 6 years of experience crafting compelling visual stories. I specialize in transforming raw footage into cinematic masterpieces that captivate and inspire.
                </p>
                <p style={{ color: '#94a3b8', lineHeight: 1.8, fontSize: 16, marginBottom: 32 }}>
                  From fast-paced social media content to cinematic brand films, I bring a unique artistic vision combined with technical expertise to every project. My work has reached millions of viewers worldwide.
                </p>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  {['Adobe Premiere', 'After Effects', 'DaVinci Resolve', 'Cinema 4D', 'Photoshop'].map(tool => (
                    <span key={tool} style={{ padding: '6px 16px', borderRadius: 999, border: '1px solid rgba(0,255,255,0.3)', color: '#00ffff', fontSize: 13, fontWeight: 500 }}>{tool}</span>
                  ))}
                </div>
              </div>
              <div className="reveal-right">
                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 32, color: '#e2e8f0' }}>My Journey</h3>
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: 24, top: 0, bottom: 0, width: 2, background: 'linear-gradient(180deg, #00ffff, #a855f7, #ec4899)' }} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                    {timeline.map((item, i) => (
                      <div key={item.year} className="reveal" style={{ display: 'flex', gap: 24, alignItems: 'flex-start', transitionDelay: `${i * 0.15}s` }}>
                        <div style={{
                          width: 48, height: 48, borderRadius: '50%', flexShrink: 0,
                          background: 'linear-gradient(135deg, #00ffff, #a855f7)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 11, fontWeight: 800, color: '#0a0a0f',
                          boxShadow: '0 0 20px rgba(0,255,255,0.4)', position: 'relative', zIndex: 1,
                        }}>{item.year.slice(2)}</div>
                        <div style={{ paddingTop: 4 }}>
                          <div style={{ fontSize: 12, color: '#00ffff', fontWeight: 600, letterSpacing: 1, marginBottom: 4 }}>{item.year}</div>
                          <div style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0', marginBottom: 6 }}>{item.title}</div>
                          <div style={{ color: '#64748b', fontSize: 14, lineHeight: 1.6 }}>{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" style={{ padding: '120px 40px', background: '#0a0a0f', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -100, right: -100, width: 500, height: 500, background: 'radial-gradient(circle, rgba(0,255,255,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div className="reveal" style={{ textAlign: 'center', marginBottom: 80 }}>
              <span className="section-badge">Services</span>
              <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, marginTop: 16 }}>
                What I <span className="gradient-text">Offer</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: 18, marginTop: 16, maxWidth: 500, margin: '16px auto 0' }}>
                Premium creative services tailored to elevate your brand
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
              {services.map((service, i) => (
                <div key={service.title} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                  <ServiceCard service={service} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: '120px 40px', background: 'linear-gradient(180deg, #0a0a0f 0%, #0f0f1a 100%)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', bottom: -200, left: '50%', transform: 'translateX(-50%)', width: 800, height: 400, background: 'radial-gradient(ellipse, rgba(168,85,247,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <div className="reveal" style={{ textAlign: 'center', marginBottom: 60 }}>
              <span className="section-badge">Contact</span>
              <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, marginTop: 16 }}>
                Let's Create <span className="gradient-text">Together</span>
              </h2>
              <p style={{ color: '#94a3b8', fontSize: 18, marginTop: 16 }}>Have a project in mind? I'd love to hear about it.</p>
            </div>
            {formSubmitted ? (
              <div className="reveal glass" style={{ borderRadius: 24, padding: 60, textAlign: 'center', border: '1px solid rgba(0,255,255,0.3)' }}>
                <div style={{ fontSize: 80, marginBottom: 24 }}>🚀</div>
                <h3 className="gradient-text" style={{ fontSize: 28, fontWeight: 800, marginBottom: 16 }}>Message Sent!</h3>
                <p style={{ color: '#94a3b8' }}>Thanks for reaching out. I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form className="reveal glass" onSubmit={e => { e.preventDefault(); setFormSubmitted(true) }} style={{
                borderRadius: 24, padding: '48px',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex', flexDirection: 'column', gap: 24,
              }}>
                <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  {[
                    { label: 'Your Name', key: 'name', type: 'text', placeholder: 'John Doe' },
                    { label: 'Email Address', key: 'email', type: 'email', placeholder: 'john@example.com' },
                  ].map(field => (
                    <div key={field.key}>
                      <label style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600, marginBottom: 8, display: 'block', letterSpacing: 1 }}>{field.label.toUpperCase()}</label>
                      <input
                        type={field.type} placeholder={field.placeholder}
                        value={(formData as Record<string, string>)[field.key]}
                        onChange={e => setFormData(d => ({ ...d, [field.key]: e.target.value }))}
                        required
                        style={{ width: '100%', padding: '14px 18px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,255,255,0.2)', color: '#e2e8f0', fontSize: 15, outline: 'none', transition: 'border-color 0.3s ease, box-shadow 0.3s ease' }}
                        onFocus={e => { e.target.style.borderColor = '#00ffff'; e.target.style.boxShadow = '0 0 20px rgba(0,255,255,0.2)' }}
                        onBlur={e => { e.target.style.borderColor = 'rgba(0,255,255,0.2)'; e.target.style.boxShadow = 'none' }}
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600, marginBottom: 8, display: 'block', letterSpacing: 1 }}>SERVICE NEEDED</label>
                  <select value={formData.service} onChange={e => setFormData(d => ({ ...d, service: e.target.value }))} style={{ width: '100%', padding: '14px 18px', borderRadius: 12, background: 'rgba(10,10,15,0.8)', border: '1px solid rgba(0,255,255,0.2)', color: '#e2e8f0', fontSize: 15, outline: 'none', cursor: 'pointer' }}>
                    <option value="">Select a service...</option>
                    <option>Video Production</option>
                    <option>Motion Graphics</option>
                    <option>Brand Videos</option>
                    <option>Social Media Content</option>
                    <option>YouTube Content</option>
                    <option>Commercial Ads</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600, marginBottom: 8, display: 'block', letterSpacing: 1 }}>YOUR MESSAGE</label>
                  <textarea rows={5} placeholder="Tell me about your project..." value={formData.message} onChange={e => setFormData(d => ({ ...d, message: e.target.value }))} required
                    style={{ width: '100%', padding: '14px 18px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,255,255,0.2)', color: '#e2e8f0', fontSize: 15, outline: 'none', resize: 'vertical', fontFamily: 'inherit', transition: 'border-color 0.3s ease, box-shadow 0.3s ease' }}
                    onFocus={e => { e.target.style.borderColor = '#00ffff'; e.target.style.boxShadow = '0 0 20px rgba(0,255,255,0.2)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(0,255,255,0.2)'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
                <button type="submit" style={{
                  padding: '18px', borderRadius: 12,
                  background: 'linear-gradient(135deg, #00ffff, #a855f7, #ec4899)',
                  backgroundSize: '200% 200%', border: 'none', cursor: 'pointer',
                  color: '#0a0a0f', fontWeight: 800, fontSize: 18,
                  boxShadow: '0 0 30px rgba(0,255,255,0.4)',
                  animation: 'gradientShift 4s ease infinite',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={e => { const b = e.currentTarget as HTMLButtonElement; b.style.transform = 'translateY(-3px)'; b.style.boxShadow = '0 10px 40px rgba(0,255,255,0.6)' }}
                onMouseLeave={e => { const b = e.currentTarget as HTMLButtonElement; b.style.transform = 'translateY(0)'; b.style.boxShadow = '0 0 30px rgba(0,255,255,0.4)' }}>
                  Send Message 🚀
                </button>
              </form>
            )}
            <div className="reveal" style={{ textAlign: 'center', marginTop: 60 }}>
              <p style={{ color: '#475569', marginBottom: 24, fontSize: 14, letterSpacing: 2 }}>OR FIND ME ON</p>
              <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
                {[
                  { icon: '📺', label: 'YouTube', color: '#ec4899' },
                  { icon: '📸', label: 'Instagram', color: '#a855f7' },
                  { icon: '🐦', label: 'Twitter', color: '#00ffff' },
                  { icon: '💼', label: 'LinkedIn', color: '#0ea5e9' },
                  { icon: '🎬', label: 'Behance', color: '#10b981' },
                ].map(social => (
                  <div key={social.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer', transition: 'transform 0.3s ease' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-8px) scale(1.1)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0) scale(1)' }}>
                    <div style={{ width: 60, height: 60, borderRadius: '50%', border: `2px solid ${social.color}40`, background: `${social.color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{social.icon}</div>
                    <div style={{ color: '#64748b', fontSize: 12 }}>{social.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ padding: '60px 40px 40px', background: 'linear-gradient(135deg, #0a0a0f, #0f0f1a)', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #00ffff, #a855f7, #ec4899, #00ffff)', backgroundSize: '200% 100%', animation: 'gradientShift 4s ease infinite' }} />
          <div className="gradient-text" style={{ fontSize: 32, fontWeight: 800, marginBottom: 16, letterSpacing: 2 }}>VIJAY DEV EDITS</div>
          <p style={{ color: '#475569', fontSize: 14, marginBottom: 32 }}>Crafting Visual Stories That Inspire</p>
          <p style={{ color: '#334155', fontSize: 13 }}>© {new Date().getFullYear()} Vijay Dev Edits. All rights reserved. Made with ❤️ & ✨</p>
        </footer>
      </main>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .form-grid { grid-template-columns: 1fr !important; }
          nav { padding: 16px 20px !important; }
        }
      `}</style>
    </>
  )
}
