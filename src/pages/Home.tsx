import React, { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronRight, Sparkles, Search, MapPin, Bookmark, ExternalLink, ChevronLeft } from 'lucide-react'
import { useAppStore, useActiveProfile } from '../store/appStore'
import { matchPrograms } from '../lib/matching'
import { ProgramCard } from '../components/ProgramCard'
import { AskFAB } from '../components/AskFAB'
import { REAL_ORGANIZATIONS, REAL_PROGRAMS } from '../data/programs'

// ─── Hero slideshow photos ────────────────────────────────────────────────────
const HERO_SLIDES = [
  { src: '/images/black-star-certificates.webp', alt: 'Students hold up certificates at the Black Star Project 25th anniversary' },
  { src: '/images/mystory1.jpg',      alt: 'Brandon and his brothers at the University of Illinois' },
  { src: '/images/nbaallstar.jpg',    alt: 'Brandon at the NBA All-Star event' },
  { src: '/images/nbaallstar2.jpg',   alt: 'Brandon at the NBA All-Star event' },
  { src: '/images/graduation.jpg',    alt: 'Brandon at graduation' },
  { src: '/images/wonbostoncomp.jpg', alt: 'Brandon after winning the Boston competition' },
]

// ─── Interest tile data ───────────────────────────────────────────────────────
const INTEREST_TILES = [
  {
    id: 'sports', label: 'Sports & fitness',
    photo: '/images/garfield-park-baseball.jpg',
    fallbackBg: 'linear-gradient(135deg,#1a56db 0%,#0f3a8a 100%)',
    interests: ['Basketball', 'Soccer', 'Football', 'Track & Field', 'Swimming', 'Tennis', 'Volleyball'],
  },
  {
    id: 'tech', label: 'Tech & engineering',
    photo: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=400&q=75',
    fallbackBg: 'linear-gradient(135deg,#0ea5e9 0%,#0369a1 100%)',
    interests: ['Coding / Programming', 'Robotics', 'Game Design', 'Web Design', 'Science', 'Math'],
  },
  {
    id: 'arts', label: 'Arts, film & media',
    photo: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=400&q=75',
    fallbackBg: 'linear-gradient(135deg,#7c3aed 0%,#4f1d96 100%)',
    interests: ['Filmmaking', 'Video Editing', 'Photography', 'Visual Art', 'Graphic Design', 'Music', 'Animation'],
  },
  {
    id: 'college', label: 'College & careers',
    photo: '/images/goingtocollege.jpg',
    fallbackBg: 'linear-gradient(135deg,#13294B 0%,#0c1d35 100%)',
    interests: ['Leadership', 'Public Speaking', 'Entrepreneurship', 'Writing', 'Journalism'],
  },
  {
    id: 'mentorship', label: 'Mentorship',
    photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=75',
    fallbackBg: 'linear-gradient(135deg,#e8530a 0%,#9a3412 100%)',
    interests: ['Tutoring / Mentoring'],
  },
  {
    id: 'community', label: 'Community',
    photo: '/images/winningessay.jpg',
    fallbackBg: 'linear-gradient(135deg,#E84A0C 0%,#9a3412 100%)',
    interests: ['Community Service'],
  },
]

// ─── Quick filter chips ───────────────────────────────────────────────────────
const QUICK_FILTERS = [
  { id: 'free', label: 'Free', param: 'freeOnly=true' },
  { id: 'paid', label: 'Paid opportunities', param: 'paid=true' },
  { id: 'afterschool', label: 'After school', param: 'times=Afternoon+%2812pm%E2%80%935pm%29' },
  { id: 'college', label: 'College students', param: 'interests=Leadership' },
]

export default function HomePage() {
  const { onboardingComplete, demoModeActive, activateDemoMode } = useAppStore()
  const activeProfile = useActiveProfile()

  if (!onboardingComplete || !activeProfile) {
    return <VisitorHomePage onDemo={activateDemoMode} />
  }
  return <ReturningUserHomePage />
}

// ─── Hero Slideshow ───────────────────────────────────────────────────────────
function HeroSlideshow() {
  const [index, setIndex] = useState(0)

  // Auto-advance every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(i => (i + 1) % HERO_SLIDES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const prev = useCallback(() => setIndex(i => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length), [])
  const next = useCallback(() => setIndex(i => (i + 1) % HERO_SLIDES.length), [])

  return (
    <div
      className="hero-photo-collage"
      style={{
        position: 'relative', width: '100%', justifySelf: 'end',
        borderRadius: 'var(--radius-lg)', overflow: 'hidden',
        aspectRatio: '3/4',
        border: '3px solid var(--orange)',
        boxShadow: '0 12px 48px rgba(232,74,12,0.22)',
        minHeight: 340,
      }}
    >
      {/* Slides */}
      {HERO_SLIDES.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover', display: 'block',
            opacity: i === index ? 1 : 0,
            transition: 'opacity 500ms ease',
          }}
        />
      ))}

      {/* Gradient overlay at bottom */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: '40%',
        background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* Prev button */}
      <button
        onClick={prev}
        aria-label="Previous photo"
        style={{
          position: 'absolute', left: '0.5rem', top: '50%', transform: 'translateY(-50%)',
          background: 'rgba(0,0,0,0.45)', border: 'none', borderRadius: '50%',
          width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', cursor: 'pointer', zIndex: 2,
          transition: 'background 150ms',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(232,74,12,0.75)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.45)')}
      >
        <ChevronLeft size={18} />
      </button>

      {/* Next button */}
      <button
        onClick={next}
        aria-label="Next photo"
        style={{
          position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)',
          background: 'rgba(0,0,0,0.45)', border: 'none', borderRadius: '50%',
          width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', cursor: 'pointer', zIndex: 2,
          transition: 'background 150ms',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(232,74,12,0.75)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.45)')}
      >
        <ChevronRight size={18} />
      </button>

      {/* Dot indicators */}
      <div style={{
        position: 'absolute', bottom: '0.6rem', left: 0, right: 0,
        display: 'flex', justifyContent: 'center', gap: '0.4rem', zIndex: 2,
      }}>
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to photo ${i + 1}`}
            style={{
              width: i === index ? 20 : 7, height: 7,
              borderRadius: 4, border: 'none', cursor: 'pointer',
              background: i === index ? 'var(--orange)' : 'rgba(255,255,255,0.5)',
              transition: 'width 250ms, background 250ms',
              padding: 0,
            }}
          />
        ))}
      </div>
    </div>
  )
}


// ─── Visitor Home ─────────────────────────────────────────────────────────────
function VisitorHomePage({ onDemo }: { onDemo: () => void }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchQuery) params.set('q', searchQuery)
    navigate(`/explore?${params.toString()}`)
  }

  const featuredOrgs = REAL_ORGANIZATIONS.slice(0, 8)
  const featuredPrograms = REAL_PROGRAMS.filter(p => p.region === 'chicago').slice(0, 2)
  const featuredCUPrograms = REAL_PROGRAMS.filter(p => p.region === 'champaign-urbana').slice(0, 2)

  return (
    <div style={{ background: 'var(--bg)' }}>

      {/* ── Hero section ─────────────────────────────────────────────────── */}
      <section style={{
        background: 'var(--bg)',
        padding: '5rem var(--page-px) 4rem',
        borderBottom: '1px solid var(--gray-100)',
      }}>
        <div className="hero-grid-2col" style={{ maxWidth: 'var(--max-w)', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          {/* Left content */}
          <div>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 5.5vw, 3.75rem)',
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: 'var(--ink)',
              marginBottom: '1.25rem',
            }}>
              Your next chapter{' '}
              <span style={{ position: 'relative', display: 'inline-block' }}>
                starts nearby.
                <span style={{
                  position: 'absolute', bottom: -4, left: 0, right: 0, height: 4,
                  background: 'var(--orange)', borderRadius: 2,
                }} />
              </span>
            </h1>

            <p style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
              color: 'var(--text-muted)',
              maxWidth: 480,
              lineHeight: 1.65,
              marginBottom: '2rem',
            }}>
              Find programs, mentors, and opportunities in Chicago and Champaign–Urbana.
            </p>

            {/* Search bar */}
            <div style={{
              background: 'var(--white)',
              border: '2px solid var(--gray-200)',
              borderRadius: 'var(--radius-full)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 0.4rem 0.4rem 1rem',
              maxWidth: 540,
              marginBottom: '1.25rem',
              boxShadow: 'var(--shadow-sm)',
              transition: 'border-color 200ms, box-shadow 200ms',
            }}
              onFocus={() => {}} // keep focus styles via CSS
            >
              <Search size={17} style={{ color: 'var(--gray-400)', flexShrink: 0 }} />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                placeholder="What do you want to try?"
                style={{
                  flex: 1, border: 'none', outline: 'none',
                  fontSize: '0.95rem', color: 'var(--ink)', background: 'transparent',
                  minWidth: 0,
                }}
              />
              <div style={{ width: 1, height: 24, background: 'var(--gray-200)', flexShrink: 0 }} />
              <button
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.3rem',
                  padding: '0 1rem', fontSize: '0.84rem', color: 'var(--gray-500)',
                  background: 'transparent', border: 'none', cursor: 'pointer', flexShrink: 0,
                  whiteSpace: 'nowrap',
                }}
              >
                <MapPin size={14} style={{ color: 'var(--cobalt)' }} /> Chicago
              </button>
              <button
                className="btn btn-primary btn-sm btn-pill"
                onClick={handleSearch}
                style={{ flexShrink: 0 }}
              >
                Explore
              </button>
            </div>

            {/* Quick filter chips */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {QUICK_FILTERS.map(f => (
                <button
                  key={f.id}
                  className="chip"
                  onClick={() => navigate(`/explore?${f.param}`)}
                  style={{ fontSize: '0.84rem' }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right: interactive photo slideshow */}
          <HeroSlideshow />
        </div>
      </section>

      {/* ── Interest tiles ────────────────────────────────────────────────── */}
      <section style={{ padding: '4rem var(--page-px)', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.75rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.02em' }}>
              Start with what interests you
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
            gap: '0.75rem',
          }}>
            {INTEREST_TILES.map(tile => (
              <button
                key={tile.id}
                onClick={() => navigate(`/explore?interests=${tile.interests.join(',')}`)}
                style={{
                  position: 'relative', borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden', cursor: 'pointer', aspectRatio: '1',
                  border: 'none', padding: 0,
                  background: tile.fallbackBg,
                  transition: 'transform 200ms, box-shadow 200ms',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-lg)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = ''
                  ;(e.currentTarget as HTMLElement).style.boxShadow = ''
                }}
              >
                <img
                  src={tile.photo}
                  alt={tile.label}
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = '0' }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.05) 60%)',
                }} />
                <div style={{
                  position: 'absolute', bottom: '0.75rem', left: '0.75rem', right: '0.75rem',
                  fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem',
                  color: 'var(--white)', lineHeight: 1.2, textAlign: 'left',
                  textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                }}>
                  {tile.label}
                </div>
                {/* Orange bottom accent */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
                  background: 'var(--orange)',
                }} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Explore organizations ─────────────────────────────────────────── */}
      <section style={{ padding: '3rem var(--page-px)', background: 'var(--surface)' }}>
        <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.01em', flexShrink: 0 }}>
              Explore organizations
            </h2>
            <div style={{ display: 'flex', gap: '0.5rem', overflow: 'hidden', flex: 1 }}>
              <div className="scroll-row" style={{ flex: 1 }}>
                {featuredOrgs.map(org => (
                  <a
                    key={org.id}
                    href={org.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                      padding: '0.5rem 1rem', background: 'var(--white)',
                      border: '1.5px solid var(--gray-200)', borderRadius: 'var(--radius-full)',
                      fontSize: '0.875rem', fontWeight: 600, color: 'var(--ink)',
                      textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0,
                      transition: 'border-color 150ms, background 150ms',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--cobalt)'
                      ;(e.currentTarget as HTMLElement).style.color = 'var(--cobalt)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--gray-200)'
                      ;(e.currentTarget as HTMLElement).style.color = 'var(--ink)'
                    }}
                  >
                    {org.name}
                  </a>
                ))}
              </div>
            </div>
            <Link to="/organizations" style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--cobalt)', flexShrink: 0 }}>
              View all <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured programs ─────────────────────────────────────────────── */}
      <section style={{ padding: '3rem var(--page-px)', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
              Featured opportunities
            </h2>
            <Link to="/explore" style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--cobalt)' }}>
              See all <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
            {[...featuredPrograms, ...featuredCUPrograms].map(program => {
              const org = REAL_ORGANIZATIONS.find(o => o.id === program.organizationId)
              if (!org) return null
              return (
                <Link key={program.id} to={`/program/${program.id}`} style={{ textDecoration: 'none' }}>
                  <div className="card card-body" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--cobalt)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {org.name}
                      </div>
                      <span style={{
                        fontSize: '0.68rem', fontWeight: 700, padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--radius-full)', flexShrink: 0,
                        background: program.region === 'chicago' ? 'var(--cobalt-pale)' : 'var(--orange-pale)',
                        color: program.region === 'chicago' ? 'var(--cobalt)' : 'var(--orange)',
                      }}>
                        {program.region === 'chicago' ? 'Chicago' : 'Champaign–Urbana'}
                      </span>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--ink)', lineHeight: 1.25 }}>
                      {program.name}
                    </div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {program.shortDescription}
                    </p>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '0.5rem' }}>
                      {program.cost === 'free' && <span className="badge badge-green">Free</span>}
                      {program.stipendAvailable && <span className="badge badge-accent">Stipend</span>}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Founder section ───────────────────────────────────────────────── */}
      <section style={{ padding: '4rem var(--page-px)', background: 'var(--navy)', color: 'var(--white)' }}>
        <div style={{ maxWidth: 'var(--max-w-sm)', margin: '0 auto' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--orange)', marginBottom: '1.25rem' }}>
            Why Branch exists
          </p>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'var(--cobalt)', marginBottom: '1.25rem',
            overflow: 'hidden', position: 'relative', flexShrink: 0,
            border: '2px solid var(--orange)',
          }}>
            {/* B is behind the image; image covers it when it loads */}
            <div style={{
              position: 'absolute', inset: 0, zIndex: 1,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 900, color: 'var(--white)',
              pointerEvents: 'none',
            }}>B</div>
            <img
              src="/images/brandon-portrait.webp"
              alt="Brandon Williams-Orr, Founder of Branch"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block', position: 'relative', zIndex: 2 }}
            />
          </div>
          <blockquote style={{
            fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)', fontFamily: 'var(--font-display)',
            fontWeight: 700, lineHeight: 1.4, color: 'var(--white)',
            marginBottom: '1rem', letterSpacing: '-0.01em',
            borderLeft: '4px solid var(--orange)', paddingLeft: '1rem',
          }}>
            "Community programs and mentorship helped shape my path to college."
          </blockquote>
          <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
            I'm Brandon Williams-Orr, an engineering student at the University of Illinois Urbana-Champaign who grew up in North Lawndale, Chicago. I built this platform to help students and families discover opportunities they might otherwise never hear about.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem' }}>Brandon Williams-Orr</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>Founder of Branch · North Lawndale → UIUC Engineering</div>
            </div>
            <a
              href="https://www.linkedin.com/in/williams-orr-brandon/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-white btn-sm btn-pill"
              style={{ textDecoration: 'none' }}
            >
              LinkedIn
            </a>
            <Link to="/about" className="btn btn-outline-white btn-sm btn-pill">
              My Story →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────────── */}
      <section style={{ padding: '3.5rem var(--page-px)', background: 'var(--surface)', textAlign: 'center' }}>
        <div style={{ maxWidth: 460, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>
            Ready to find your next opportunity?
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Takes 3 minutes. No account required to start.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/onboarding" className="btn btn-primary btn-xl btn-pill">
              Get started <ArrowRight size={18} />
            </Link>
            <Link to="/explore" className="btn btn-outline btn-xl btn-pill">
              Browse programs
            </Link>
          </div>
          <button
            onClick={onDemo}
            style={{ marginTop: '1rem', fontSize: '0.84rem', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
          >
            See a demo walkthrough
          </button>
        </div>
      </section>

      <AskFAB />
    </div>
  )
}

// ─── Returning User Home ──────────────────────────────────────────────────────
function ReturningUserHomePage() {
  const { demoModeActive } = useAppStore()
  const activeProfile = useActiveProfile()
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState<string | null>(null)

  if (!activeProfile) return null

  const matches = matchPrograms(activeProfile, { includeSample: demoModeActive, includeDemo: false })

  const negativeSignals = new Set(
    Object.entries(activeProfile.feedbackByProgramId)
      .filter(([, f]) => ['too-far', 'wrong-schedule', 'want-different', 'already-participated'].includes(f.signal))
      .map(([id]) => id)
  )

  let recommendations = matches.filter(m => !negativeSignals.has(m.program.id))
  if (activeFilter === 'free') recommendations = recommendations.filter(m => m.program.cost === 'free')
  if (activeFilter === 'stipend') recommendations = recommendations.filter(m => m.program.stipendAvailable)

  const savedMatches = matches.filter(m => activeProfile.savedProgramIds.includes(m.program.id))
  const negCount = Object.values(activeProfile.feedbackByProgramId)
    .filter(f => ['too-far', 'wrong-schedule', 'want-different', 'already-participated'].includes(f.signal))
    .length

  return (
    <div className="page">
      {/* Header */}
      <div style={{ background: 'var(--navy)', color: 'var(--white)', padding: '1.5rem var(--page-px) 2rem' }}>
        <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto' }}>
          {demoModeActive && (
            <div style={{ marginBottom: '0.75rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span className="badge badge-demo">Demo mode</span>
              <Link to="/demo" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>View walkthrough →</Link>
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.2rem' }}>
                Hey, {activeProfile.preferredName || 'there'}
              </p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 800, color: 'var(--white)', letterSpacing: '-0.02em' }}>
                What's next for you
              </h1>
            </div>
            <Link to="/profile" className="btn btn-sm btn-outline-white btn-pill" style={{ flexShrink: 0, marginTop: '0.25rem' }}>
              Edit profile
            </Link>
          </div>
          <div style={{ marginTop: '1rem', padding: '0.9rem 1.1rem', background: 'rgba(255,255,255,0.08)', borderRadius: 'var(--radius)', fontSize: '0.875rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.5 }}>
            {activeProfile.interests.length > 0 && (
              <span>
                <strong style={{ color: 'var(--white)' }}>Interests:</strong>{' '}
                {activeProfile.interests.slice(0, 3).join(', ')}{activeProfile.interests.length > 3 ? ` +${activeProfile.interests.length - 3} more` : ''}{' · '}
              </span>
            )}
            {activeProfile.neighborhood && (
              <span><strong style={{ color: 'var(--white)' }}>📍</strong>{' '}{activeProfile.neighborhood}{' · '}</span>
            )}
            <span>{activeProfile.budgetFreeOnly ? 'Free only' : 'Open to all options'}</span>
            {negCount > 0 && (
              <span style={{ marginLeft: '0.5rem', fontSize: '0.78rem', opacity: 0.7 }}>
                · {negCount} program{negCount > 1 ? 's' : ''} hidden from feedback
              </span>
            )}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', padding: '1.5rem var(--page-px)' }}>
        {/* Quick filters */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)', alignSelf: 'center', fontWeight: 600 }}>Refine:</span>
          {[{ id: 'free', label: 'Free only' }, { id: 'stipend', label: 'Paid/stipend' }].map(f => (
            <button
              key={f.id}
              className={`chip${activeFilter === f.id ? ' selected' : ''}`}
              style={{ fontSize: '0.82rem' }}
              onClick={() => setActiveFilter(activeFilter === f.id ? null : f.id)}
            >
              {f.label}
            </button>
          ))}
          {activeFilter && (
            <button className="btn btn-ghost btn-sm" style={{ padding: '0.3rem 0.5rem' }} onClick={() => setActiveFilter(null)}>
              Clear
            </button>
          )}
        </div>

        {/* Recommendations */}
        <section style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h2 className="section-title">For you</h2>
            <Link to="/explore" className="section-link">All programs <ChevronRight size={14} /></Link>
          </div>

          {recommendations.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state-title">No matches yet</p>
              <p className="empty-state-body">Update your interests or availability to get recommendations.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {recommendations.slice(0, 5).map(m => (
                <ProgramCard key={m.program.id} match={m} showReasons />
              ))}
            </div>
          )}

          {recommendations.length > 5 && (
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <Link to="/explore" className="btn btn-outline btn-sm btn-pill">
                See all {recommendations.length} matches <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </section>

        {/* Saved */}
        {savedMatches.length > 0 && (
          <section style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h2 className="section-title">Saved</h2>
              <Link to="/saved" className="section-link"><Bookmark size={14} /> View all</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {savedMatches.slice(0, 2).map(m => (
                <ProgramCard key={m.program.id} match={m} showReasons compact />
              ))}
            </div>
          </section>
        )}
      </div>

      <AskFAB />
    </div>
  )
}
