'use client'
import React, { useState, useEffect, useRef } from 'react'

// ─── Data ────────────────────────────────────────────────
const SERVICES = [
  {
    icon: '🍽️',
    title: 'Event Catering',
    desc: 'From intimate gatherings to grand celebrations, we travel across Nigeria to deliver exceptional culinary experiences at your event.',
    highlight: 'Interstate coverage',
  },
  {
    icon: '👨‍🍳',
    title: 'Culinary Training',
    desc: 'Join our culinary academy and master the art of professional cooking. Practical, hands-on training for passionate food lovers.',
    highlight: 'Best academy in Owerri',
  },
  {
    icon: '🥘',
    title: 'Meals in Bowls',
    desc: 'Hearty, comforting meals thoughtfully prepared and beautifully presented in generous serving bowls.',
    highlight: 'Restaurant quality',
  },
  {
    icon: '🫙',
    title: 'Food Trays',
    desc: 'Curated food trays perfect for family meals, parties, and celebrations. Fresh, flavourful, and delivered with care.',
    highlight: 'Perfect for events',
  },
  {
    icon: '📦',
    title: 'Food Boxes',
    desc: 'Beautifully packaged food boxes ideal for gifting, corporate orders, and personal treats.',
    highlight: 'Gift-ready packaging',
  },
  {
    icon: '🌤️',
    title: 'Daily Lunch Packs',
    desc: 'Subscribe to our daily lunch delivery and enjoy fresh, home-style meals at your office or home every weekday.',
    highlight: 'Subscribe & save',
  },
]

const MARQUEE_ITEMS = [
  'Event Catering', '★', 'Culinary Academy', '★', 'Food Safety Certified', '★',
  'Daily Lunch Packs', '★', 'Food Trays & Boxes', '★', 'Based in Owerri', '★',
  'Interstate Service', '★', 'Quality • Hygiene • Presentation', '★',
]

const STATS = [
  { value: '5.0', label: 'Google Rating', sub: '★★★★★' },
  { value: '3+', label: 'Years of Service', sub: 'Trusted since 2022' },
  { value: '6', label: 'Service Categories', sub: 'Something for everyone' },
  { value: '100%', label: 'Food Safety Certified', sub: 'Hygiene guaranteed' },
]

// ─── Components ──────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Services', 'About', 'Gallery', 'Contact']

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(253,246,236,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(234,88,12,0.15)' : 'none',
        boxShadow: scrolled ? '0 2px 32px rgba(26,15,10,0.08)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--dark)', letterSpacing: '-0.02em', lineHeight: 1, display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{ background: 'linear-gradient(135deg, var(--ember), var(--clay))', color: 'white', width: '38px', height: '38px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', transform: 'rotate(-8deg)', boxShadow: '0 4px 12px rgba(234,88,12,0.3)' }}>
            🥘
          </div>
          <div>
            La Olla<br />
            <span style={{ color: 'var(--ember)', fontSize: '0.9em', letterSpacing: '0.02em' }}>Caliente</span>
          </div>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500, color: 'var(--warm-mid)', letterSpacing: '0.05em', textTransform: 'uppercase', textDecoration: 'none' }}
              className="hover:text-orange-600 transition-colors"
            >{l}</a>
          ))}
          <a href="https://wa.me/2348035904687" target="_blank" rel="noopener noreferrer"
            style={{ background: 'var(--ember)', color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.875rem', padding: '0.5rem 1.25rem', borderRadius: '100px', textDecoration: 'none', letterSpacing: '0.03em' }}
            className="hover:bg-orange-700 transition-colors"
          >WhatsApp Us</a>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1.5 p-2">
          <span style={{ display: 'block', width: 24, height: 2, background: 'var(--dark)', borderRadius: 2, transition: '0.3s', transform: open ? 'rotate(45deg) translate(3px,3px)' : '' }} />
          <span style={{ display: 'block', width: 24, height: 2, background: 'var(--dark)', borderRadius: 2, opacity: open ? 0 : 1, transition: '0.3s' }} />
          <span style={{ display: 'block', width: 24, height: 2, background: 'var(--dark)', borderRadius: 2, transition: '0.3s', transform: open ? 'rotate(-45deg) translate(3px,-3px)' : '' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: 'rgba(253,246,236,0.97)', backdropFilter: 'blur(16px)', borderTop: '1px solid rgba(234,88,12,0.1)' }} className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 500, color: 'var(--warm-mid)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.05em' }}
            >{l}</a>
          ))}
          <a href="https://wa.me/2348035904687" target="_blank" rel="noopener noreferrer"
            style={{ background: 'var(--ember)', color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.95rem', padding: '0.75rem 1.5rem', borderRadius: '100px', textDecoration: 'none', textAlign: 'center' }}
          >Chat on WhatsApp</a>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero-grain min-h-screen flex flex-col justify-center relative overflow-hidden" style={{ paddingTop: '6rem' }}>
      {/* Decorative circle */}
      <div className="animate-spin-slow" style={{
        position: 'absolute', top: '-10%', right: '-8%', width: 480, height: 480,
        borderRadius: '50%', border: '1.5px dashed rgba(234,88,12,0.2)', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', top: '5%', right: '2%', width: 320, height: 320,
        borderRadius: '50%', border: '1px solid rgba(234,88,12,0.1)', pointerEvents: 'none'
      }} />

      {/* Floating badge */}
      <div className="animate-fadeUp-d4" style={{
        position: 'absolute', top: '30%', right: '6%', width: 120, height: 120,
        borderRadius: '50%', background: 'var(--ember)', color: '#fff',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 8px 40px rgba(234,88,12,0.4)', fontSize: '0.65rem', fontWeight: 700,
        textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.08em',
        fontFamily: 'var(--font-body)', lineHeight: 1.3,
      }}>
        <span style={{ fontSize: '1.6rem', marginBottom: 2 }}>🛡️</span>
        Food Safety<br />Certified
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24 flex flex-col items-center text-center relative z-10">
        {/* Tag */}
        <div className="animate-fadeUp" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(234,88,12,0.1)', border: '1px solid rgba(234,88,12,0.25)',
          borderRadius: '100px', padding: '0.4rem 1.25rem', marginBottom: '2rem',
        }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--ember)', display: 'inline-block' }} className="animate-flame" />
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--ember)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Based in Owerri • Interstate Coverage
          </span>
        </div>

        <h1 className="animate-fadeUp-d1" style={{
          fontFamily: 'var(--font-display)', fontWeight: 700, lineHeight: 1.05,
          fontSize: 'clamp(3.5rem, 8vw, 6.5rem)', color: 'var(--dark)', letterSpacing: '-0.02em',
          marginBottom: '1rem',
        }}>
          Where Every Meal<br />
          Tells a <em style={{ fontStyle: 'italic', color: 'var(--ember)' }}>Story</em>
        </h1>

        <p className="animate-fadeUp-d2" style={{
          fontFamily: 'var(--font-body)', fontSize: 'clamp(1rem, 2vw, 1.15rem)',
          color: 'var(--warm-mid)', lineHeight: 1.8, maxWidth: 640, marginTop: '1rem', marginBottom: '2.5rem',
        }}>
          La Olla Caliente is Owerri's premier food service and culinary school — passionate about quality meals, great presentation, impeccable service, and the highest standards of food hygiene.
        </p>

        <div className="animate-fadeUp-d3 flex flex-wrap gap-4 justify-center">
          <a href="#contact"
            style={{ background: 'var(--ember)', color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.95rem', padding: '0.875rem 2.25rem', borderRadius: '100px', textDecoration: 'none', letterSpacing: '0.02em', boxShadow: '0 8px 24px rgba(234,88,12,0.35)', transition: 'transform 0.2s, background 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = 'var(--clay)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.background = 'var(--ember)' }}
          >Book a Service</a>
          <a href="https://wa.me/2348035904687" target="_blank" rel="noopener noreferrer"
            style={{ background: '#fff', color: 'var(--dark)', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.95rem', padding: '0.875rem 2.25rem', borderRadius: '100px', textDecoration: 'none', letterSpacing: '0.02em', border: '1px solid rgba(26,15,10,0.1)', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', transition: 'transform 0.2s, background 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = 'rgba(253,246,236,1)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.background = '#fff' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.548 4.112 1.51 5.845L0 24l6.335-1.652A11.956 11.956 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.375l-.36-.213-3.76.98 1.01-3.668-.234-.376A9.818 9.818 0 1112 21.818z"/></svg>
            Chat on WhatsApp
          </a>
        </div>

        {/* Address chip */}
        <div className="animate-fadeUp-d4" style={{ marginTop: '3.5rem', display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.6)', padding: '0.6rem 1.25rem', borderRadius: '100px', border: '1px solid rgba(26,15,10,0.05)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ember)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--warm-mid)', letterSpacing: '0.02em', fontWeight: 500 }}>
            97 Works Layout Rd, Owerri 460108, Imo State • Akazuru Estate
          </span>
        </div>
      </div>

      {/* Bottom wave */}
      <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0, overflow: 'hidden', lineHeight: 0 }}>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 60 }}>
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="rgba(26,15,10,0.04)" />
        </svg>
      </div>
    </section>
  )
}

function MarqueeBar() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div style={{ background: 'var(--dark)', overflow: 'hidden', padding: '0.875rem 0', borderTop: '1px solid rgba(234,88,12,0.3)' }}>
      <div className="marquee-track" style={{ display: 'flex', whiteSpace: 'nowrap', gap: '3rem' }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ fontFamily: 'var(--font-display)', fontStyle: item === '★' ? 'normal' : 'italic', fontSize: '1.1rem', color: item === '★' ? 'var(--ember)' : 'rgba(253,246,236,0.8)', fontWeight: item === '★' ? 700 : 400, letterSpacing: item === '★' ? '0' : '0.02em', flexShrink: 0 }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

function Stats() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.2 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} style={{ background: 'var(--dark)', padding: '5rem 1.5rem' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <div key={i} className={`section-reveal ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${i * 0.1}s`, textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 700, color: 'var(--ember)', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--cream)', marginTop: '0.5rem', letterSpacing: '0.03em' }}>{s.label}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'rgba(253,246,236,0.5)', marginTop: '0.25rem' }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="services" ref={ref} style={{ background: 'var(--cream)', padding: '6rem 1.5rem' }}>
      <div className="max-w-7xl mx-auto">
        <div style={{ marginBottom: '4rem' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--ember)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.75rem' }}>What We Offer</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 700, color: 'var(--dark)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            A Feast of<br /><em style={{ color: 'var(--ember)' }}>Services</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => (
            <div key={i}
              className={`section-reveal ${visible ? 'visible' : ''}`}
              style={{
                transitionDelay: `${i * 0.1}s`,
                background: '#fff',
                borderRadius: 20,
                padding: '2rem',
                border: '1px solid rgba(234,88,12,0.1)',
                boxShadow: '0 2px 20px rgba(26,15,10,0.05)',
                cursor: 'default',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease, opacity 0.9s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(234,88,12,0.15)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 20px rgba(26,15,10,0.05)' }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{svc.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '0.5rem', letterSpacing: '-0.01em' }}>{svc.title}</h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--warm-mid)', lineHeight: 1.7, marginBottom: '1.25rem' }}>{svc.desc}</p>
              <span style={{ display: 'inline-block', background: 'rgba(234,88,12,0.08)', color: 'var(--ember)', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.3rem 0.75rem', borderRadius: '100px', border: '1px solid rgba(234,88,12,0.2)' }}>
                {svc.highlight}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const pillars = [
    { icon: '✨', label: 'Quality Meals' },
    { icon: '🎨', label: 'Great Presentation' },
    { icon: '🤝', label: 'Good Service' },
    { icon: '🧼', label: 'Food Hygiene' },
  ]

  return (
    <section id="about" ref={ref} style={{ background: 'var(--dark)', padding: '6rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
      {/* BG decoration */}
      <div style={{ position: 'absolute', top: -100, left: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(234,88,12,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -80, right: -80, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(184,61,30,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div className={`section-reveal ${visible ? 'visible' : ''}`}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--ember)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.75rem' }}>Our Story</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 700, color: 'var(--cream)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
              Passionate About <em style={{ color: 'var(--ember)' }}>Every Bite</em>
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(253,246,236,0.7)', lineHeight: 1.8, marginBottom: '1rem' }}>
              La Olla Caliente — meaning "The Hot Pot" — was born from a deep love for food, people, and the transformative power of a well-prepared meal. We are based in Owerri, Imo State, but our passion takes us across Nigeria.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(253,246,236,0.7)', lineHeight: 1.8, marginBottom: '2.5rem' }}>
              As a food safety certified brand, we uphold the highest standards of hygiene and quality. Whether we're catering your grand event, teaching culinary skills, or packing your daily lunch, customer satisfaction is always at the heart of everything we do.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((p, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(253,246,236,0.05)', borderRadius: 12, padding: '0.875rem 1rem', border: '1px solid rgba(234,88,12,0.15)' }}>
                  <span style={{ fontSize: '1.4rem' }}>{p.icon}</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--cream)' }}>{p.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Review card + address card */}
          <div className={`section-reveal ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Google reviews */}
            <div style={{ background: '#fff', borderRadius: 20, padding: '1.75rem', boxShadow: '0 8px 40px rgba(0,0,0,0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.25rem' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--ember)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 700, color: 'var(--dark)' }}>Google Reviews</div>
                  <div style={{ display: 'flex', gap: 2 }}>{'★★★★★'.split('').map((s, i) => <span key={i} style={{ color: '#fbbc04', fontSize: '0.9rem' }}>{s}</span>)}</div>
                </div>
                <div style={{ marginLeft: 'auto', fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--dark)' }}>5.0</div>
              </div>

              {[{ name: 'Esther Onyedikachi', text: 'She\'s the best food vendor ever — the quality and presentation are outstanding.' }, { name: 'Dinms Professional Services', text: 'The best culinary academy in Owerri. Exceptional training, wonderful environment.' }].map((r, i) => (
                <div key={i} style={{ borderTop: i === 0 ? 'none' : '1px solid rgba(0,0,0,0.06)', paddingTop: i === 0 ? 0 : '1rem', marginTop: i === 0 ? 0 : '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '0.4rem' }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: `hsl(${30 + i * 40}, 70%, 60%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>
                      {r.name[0]}
                    </div>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--dark)' }}>{r.name}</span>
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: 1 }}>{'★★★★★'.split('').map((s, j) => <span key={j} style={{ color: '#fbbc04', fontSize: '0.75rem' }}>{s}</span>)}</div>
                  </div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--warm-mid)', lineHeight: 1.6, fontStyle: 'italic' }}>"{r.text}"</p>
                </div>
              ))}
            </div>

            {/* Address card */}
            <div style={{ background: 'rgba(234,88,12,0.12)', borderRadius: 20, padding: '1.5rem', border: '1px solid rgba(234,88,12,0.25)' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>📍</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--ember)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.3rem' }}>Visit Us</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--cream)', lineHeight: 1.6 }}>97 Works Layout Rd, Owerri 460108<br />Imo State (Akazuru Estate)</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(253,246,236,0.6)', marginTop: '0.5rem' }}>Opens 11:00 AM • 📞 0810 639 2756</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  // Visual placeholders with warm food-themed gradients & labels
  const cells = [
    { label: 'Event Catering', img: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80' },
    { label: 'Culinary Training', img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80' },
    { label: 'Food Trays', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80' },
    { label: 'Meals in Bowls', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80' },
    { label: 'Food Boxes', img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80' },
    { label: 'Lunch Packs', img: 'https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?w=600&q=80' },
  ]

  return (
    <section id="gallery" ref={ref} style={{ background: 'var(--cream)', padding: '6rem 1.5rem' }}>
      <div className="max-w-7xl mx-auto">
        <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--ember)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.75rem' }}>Our Gallery</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 700, color: 'var(--dark)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              Crafted with <em style={{ color: 'var(--ember)' }}>Love</em>
            </h2>
          </div>
          <a href="https://www.instagram.com/la_olla_caliente_catering" target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--ember)', border: '2px solid var(--ember)', borderRadius: '100px', padding: '0.5rem 1.25rem' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--ember)"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            View on Instagram
          </a>
        </div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[240px]">
          {cells.map((cell, i) => (
            <div
              key={i}
              className={`section-reveal ${visible ? 'visible' : ''} ${i === 0 || i === 3 ? 'md:col-span-2' : 'md:col-span-1'} ${i === 3 ? 'sm:col-span-2' : ''}`}
              style={{
                transitionDelay: `${i * 0.08}s`,
                borderRadius: 20,
                cursor: 'pointer',
                overflow: 'hidden',
                position: 'relative',
                transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s ease',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(234,88,12,0.2)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)' }}
            >
              <img src={cell.img} alt={cell.label} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,15,10,0.85) 0%, transparent 50%)', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem', pointerEvents: 'none', display: 'flex', alignItems: 'flex-end' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: '#fff', letterSpacing: '0.02em', textShadow: '0 2px 8px rgba(0,0,0,0.4)', lineHeight: 1.1 }}>{cell.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactForm() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  
  type ContactFormState = { name: string; email: string; phone: string; service: string; guests: string; message: string; };
  const [form, setForm] = useState<ContactFormState>({ name: '', email: '', phone: '', service: '', guests: '', message: '' })
  const [status, setStatus] = useState<'loading' | 'success' | 'error' | null>(null)
  const [result, setResult] = useState<any>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setResult(data)
      } else {
        setStatus('error')
        setResult(data)
      }
    } catch {
      setStatus('error')
      setResult({ error: 'Network error. Please try WhatsApp directly.' })
    }
  }

  const inputStyle = {
    width: '100%', background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(253,246,236,0.15)',
    borderRadius: 12, padding: '0.875rem 1rem', color: 'var(--cream)',
    fontFamily: 'var(--font-body)', fontSize: '0.95rem', outline: 'none',
    transition: 'border-color 0.2s ease',
  }

  const labelStyle = {
    display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontWeight: 700,
    color: 'rgba(253,246,236,0.6)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.4rem',
  }

  return (
    <section id="contact" ref={ref} style={{ background: 'var(--dark)', padding: '6rem 1.5rem' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className={`section-reveal ${visible ? 'visible' : ''}`}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--ember)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.75rem' }}>Get In Touch</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, color: 'var(--cream)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
              Let's Make Your<br /><em style={{ color: 'var(--ember)' }}>Event Unforgettable</em>
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(253,246,236,0.65)', lineHeight: 1.8, marginBottom: '3rem' }}>
              Ready to book or want to learn more? Fill out the form and we'll respond promptly. For faster response, reach us directly on WhatsApp.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <a href="https://wa.me/2348035904687" target="_blank" rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}
              >
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.548 4.112 1.51 5.845L0 24l6.335-1.652A11.956 11.956 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.375l-.36-.213-3.76.98 1.01-3.668-.234-.376A9.818 9.818 0 1112 21.818z"/></svg>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(253,246,236,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>WhatsApp (Faster)</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--cream)', fontWeight: 600 }}>+234 803 590 4687</div>
                </div>
              </a>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(234,88,12,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid rgba(234,88,12,0.3)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ember)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(253,246,236,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>Phone</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--cream)', fontWeight: 600 }}>0810 639 2756</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(234,88,12,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid rgba(234,88,12,0.3)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ember)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(253,246,236,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>Address</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--cream)', fontWeight: 500, lineHeight: 1.5 }}>97 Works Layout Rd, Owerri<br />Imo State, Nigeria</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className={`section-reveal ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name" style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'var(--ember)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(253,246,236,0.15)'}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Phone</label>
                  <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+234 ..." style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'var(--ember)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(253,246,236,0.15)'}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Email Address *</label>
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--ember)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(253,246,236,0.15)'}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>Service Interest</label>
                  <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                    style={{ ...inputStyle, cursor: 'pointer' }}
                    onFocus={e => e.target.style.borderColor = 'var(--ember)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(253,246,236,0.15)'}
                  >
                    <option value="" style={{ background: 'var(--dark)' }}>Select service</option>
                    {SERVICES.map(s => <option key={s.title} value={s.title} style={{ background: 'var(--dark)' }}>{s.title}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>No. of Guests</label>
                  <input type="number" min="1" value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}
                    placeholder="e.g. 100" style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'var(--ember)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(253,246,236,0.15)'}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Message *</label>
                <textarea required rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your event, requirements, or questions..."
                  style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                  onFocus={e => e.target.style.borderColor = 'var(--ember)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(253,246,236,0.15)'}
                />
              </div>

              {status === 'success' && (
                <div style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 12, padding: '1rem 1.25rem' }}>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: '#4ade80', marginBottom: '0.5rem' }}>✅ {result?.message}</p>
                  {result?.whatsappUrl && (
                    <a href={result.whatsappUrl} target="_blank" rel="noopener noreferrer"
                      style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 600, color: '#25D366', textDecoration: 'none' }}
                    >→ Also send via WhatsApp for fastest response</a>
                  )}
                </div>
              )}

              {status === 'error' && (
                <div style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 12, padding: '1rem 1.25rem' }}>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: '#f87171' }}>❌ {result?.error}</p>
                </div>
              )}

              <button type="submit" disabled={status === 'loading'}
                style={{ background: status === 'loading' ? 'rgba(234,88,12,0.5)' : 'var(--ember)', color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '1rem', padding: '1rem 2rem', borderRadius: '100px', border: 'none', cursor: status === 'loading' ? 'not-allowed' : 'pointer', letterSpacing: '0.03em', transition: 'background 0.2s ease, transform 0.15s ease', boxShadow: '0 4px 24px rgba(234,88,12,0.35)' }}
                onMouseEnter={e => { if (status !== 'loading') e.currentTarget.style.background = 'var(--clay)' }}
                onMouseLeave={e => { if (status !== 'loading') e.currentTarget.style.background = 'var(--ember)' }}
              >
                {status === 'loading' ? 'Sending...' : 'Send Enquiry →'}
              </button>

              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(253,246,236,0.4)', textAlign: 'center' }}>
                Or WhatsApp us directly at <a href="https://wa.me/2348035904687" style={{ color: '#25D366', textDecoration: 'none' }}>wa.me/2348035904687</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ background: '#0d0704', padding: '3rem 1.5rem', borderTop: '1px solid rgba(234,88,12,0.15)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--cream)', letterSpacing: '-0.02em', lineHeight: 1, display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ background: 'linear-gradient(135deg, var(--ember), var(--clay))', color: 'white', width: '42px', height: '42px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', transform: 'rotate(-8deg)' }}>
                🥘
              </div>
              <div>
                La Olla<br />
                <span style={{ color: 'var(--ember)', fontSize: '0.9em', letterSpacing: '0.02em' }}>Caliente</span>
              </div>
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(253,246,236,0.4)', marginTop: '1rem' }}>Quality • Hygiene • Presentation</p>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="https://www.instagram.com/la_olla_caliente_catering" target="_blank" rel="noopener noreferrer"
              style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(253,246,236,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(253,246,236,0.1)', textDecoration: 'none', transition: 'background 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(234,88,12,0.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(253,246,236,0.05)'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="rgba(253,246,236,0.6)"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="https://wa.me/2348035904687" target="_blank" rel="noopener noreferrer"
              style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(37,211,102,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(37,211,102,0.2)', textDecoration: 'none', transition: 'background 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(37,211,102,0.25)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(37,211,102,0.1)'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.548 4.112 1.51 5.845L0 24l6.335-1.652A11.956 11.956 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.375l-.36-.213-3.76.98 1.01-3.668-.234-.376A9.818 9.818 0 1112 21.818z"/></svg>
            </a>
          </div>
        </div>

        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(253,246,236,0.06)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(253,246,236,0.3)' }}>
            © {new Date().getFullYear()} La Olla Caliente. All rights reserved.
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(253,246,236,0.25)' }}>
            Owerri, Imo State, Nigeria 🇳🇬
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── Page ────────────────────────────────────────────────
export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <MarqueeBar />
      <Stats />
      <Services />
      <About />
      <Gallery />
      <ContactForm />
      <Footer />
    </main>
  )
}