import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, ArrowRight, X, ChevronLeft, ChevronRight, Linkedin } from 'lucide-react'

// ─── Gallery photos ───────────────────────────────────────────────────────────
const GALLERY_PHOTOS = [
  {
    src: '/images/mystory1.jpg',
    alt: '',
    caption: '',
    fallbackColor: '#13294B',
  },
  {
    src: '/images/nbaallstar.jpg',
    alt: '',
    caption: '',
    fallbackColor: '#1a1a1a',
  },
  {
    src: '/images/nbaallstar2.jpg',
    alt: '',
    caption: '',
    fallbackColor: '#1a1a1a',
  },
  {
    src: '/images/graduation.jpg',
    alt: '',
    caption: '',
    fallbackColor: '#13294B',
  },
  {
    src: '/images/wonbostoncomp.jpg',
    alt: '',
    caption: '',
    fallbackColor: '#1a3a1a',
  },
  {
    src: '/images/goingtocollege.jpg',
    alt: '',
    caption: '',
    fallbackColor: '#13294B',
  },
  {
    src: '/images/winningessay.jpg',
    alt: '',
    caption: '',
    fallbackColor: '#4a2a0a',
  },
  {
    src: '/images/base-baseball-coaching.webp',
    alt: 'A coach crouches with two young baseball players on an indoor turf field at The BASE Chicago',
    caption: 'The BASE Chicago — youth baseball program',
    fallbackColor: '#1a3a5c',
  },
  {
    src: '/images/base-scholars-event.webp',
    alt: 'A group of young adults and adults pose together at a scholars recognition event',
    caption: 'The BASE Chicago — scholars event',
    fallbackColor: '#1a4a2e',
  },
  {
    src: '/images/base-campus-visit.webp',
    alt: 'A group of students wearing The BASE Chicago hoodies sit together on steps outside a brick building',
    caption: 'The BASE Chicago — college campus visit',
    fallbackColor: '#3a1a5c',
  },
  {
    src: '/images/black-star-certificates.webp',
    alt: 'Students hold up certificates in front of a Black Star Project 25th anniversary banner reading "Educate or Die"',
    caption: 'The Black Star Project — 25th anniversary celebration',
    fallbackColor: '#4a2a0a',
  },
  {
    src: '/images/black-star-reading.jpeg',
    alt: 'Three young students sit and read books surrounded by full bookshelves and framed certificates on the wall',
    caption: 'The Black Star Project — youth reading program',
    fallbackColor: '#1a3a1a',
  },
]

// ─── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({ photos, index, onClose, onPrev, onNext }: {
  photos: typeof GALLERY_PHOTOS
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const photo = photos[index]

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose, onPrev, onNext])

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.92)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem',
      }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute', top: '1rem', right: '1rem',
          background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%',
          width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', cursor: 'pointer', zIndex: 1001,
        }}
        aria-label="Close"
      >
        <X size={20} />
      </button>

      {/* Prev button */}
      {photos.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); onPrev() }}
          style={{
            position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%',
            width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', cursor: 'pointer', zIndex: 1001,
          }}
          aria-label="Previous photo"
        >
          <ChevronLeft size={22} />
        </button>
      )}

      {/* Next button */}
      {photos.length > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); onNext() }}
          style={{
            position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%',
            width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', cursor: 'pointer', zIndex: 1001,
          }}
          aria-label="Next photo"
        >
          <ChevronRight size={22} />
        </button>
      )}

      {/* Image */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '90vw', maxHeight: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          onError={(e) => {
            const el = e.currentTarget as HTMLImageElement
            el.style.display = 'none'
            const parent = el.parentElement
            if (parent) {
              const fb = parent.querySelector('.lb-fallback') as HTMLElement | null
              if (fb) fb.style.display = 'flex'
            }
          }}
          style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 8 }}
        />
        <div
          className="lb-fallback"
          style={{
            display: 'none', width: '70vw', height: '50vh',
            background: photo.fallbackColor, borderRadius: 8,
            alignItems: 'center', justifyContent: 'center',
            color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', fontStyle: 'italic',
          }}
        >
          {photo.caption ? `Photo coming soon — ${photo.caption}` : 'Photo coming soon'}
        </div>
        {photo.caption && (
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', textAlign: 'center' }}>
            {photo.caption}
          </p>
        )}
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem' }}>
          {index + 1} / {photos.length} · Press Esc to close · Arrow keys to navigate
        </p>
      </div>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function AboutPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [portraitLoaded, setPortraitLoaded] = useState(false)

  const openLightbox = useCallback((i: number) => setLightboxIndex(i), [])
  const closeLightbox = useCallback(() => setLightboxIndex(null), [])
  const prevPhoto = useCallback(() => setLightboxIndex(i => i !== null ? (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length : null), [])
  const nextPhoto = useCallback(() => setLightboxIndex(i => i !== null ? (i + 1) % GALLERY_PHOTOS.length : null), [])

  return (
    <div className="page">
      {lightboxIndex !== null && (
        <Lightbox
          photos={GALLERY_PHOTOS}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevPhoto}
          onNext={nextPhoto}
        />
      )}

      <div className="page-header" style={{ marginBottom: '1.5rem' }}>
        <div className="container">
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>My Story</h1>
        </div>
      </div>

      <div className="container">

        {/* ── Founder section ──────────────────────────────────────────────── */}
        <div className="card card-body" style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>

            {/* Portrait */}
            <div style={{ flexShrink: 0 }}>
              <div style={{ position: 'relative', width: 120, height: 120, borderRadius: '50%', overflow: 'hidden', background: 'var(--cobalt)' }}>
                {/* Fallback initial — only visible when photo has not loaded */}
                {!portraitLoaded && (
                  <div style={{
                    position: 'absolute', inset: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-display)', fontWeight: 900,
                    fontSize: '2.5rem', color: 'var(--white)',
                    pointerEvents: 'none',
                  }}>B</div>
                )}
                <img
                  src="/images/brandon-portrait.webp"
                  alt="Brandon Williams-Orr, founder of Branch"
                  onLoad={() => setPortraitLoaded(true)}
                  onError={() => setPortraitLoaded(false)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                />
              </div>
            </div>

            {/* Bio */}
            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--ink)', marginBottom: '0.2rem' }}>
                Brandon Williams-Orr
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--cobalt)', fontWeight: 600, marginBottom: '0.75rem' }}>
                Founder of Branch · Engineering student at the University of Illinois Urbana-Champaign
              </div>
              <a
                href="https://www.linkedin.com/in/williams-orr-brandon/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.84rem', color: '#0a66c2', fontWeight: 600, textDecoration: 'none', marginBottom: '1rem' }}
              >
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </div>

          <h2 className="section-title" style={{ marginBottom: '1rem', marginTop: '0.5rem' }}>Why I built this</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--gray-700)' }}>
            <p>
              I'm Brandon Williams-Orr, an engineering student at the University of Illinois Urbana-Champaign who grew up in North Lawndale, Chicago.
            </p>
            <p>
              Community programs and mentorship helped shape my path to college. Through experiences with The Black Star Project, The BASE Chicago, and people who invested their time in me, I saw how much access to the right support can matter.
            </p>
            <p>
              I built this platform to help students and families discover opportunities they might otherwise never hear about. I want someone to find a program that fits their interests, connect with the people behind it, and take a real step toward getting involved.
            </p>
            <p>
              The platform currently focuses on Chicago and Champaign–Urbana, connecting the community I come from with the community where I attend college. With more time, research, and relationships with local organizations, I plan to expand to additional communities and keep improving the accuracy and usefulness of the directory.
            </p>
            <p style={{ color: 'var(--cobalt)', fontWeight: 600 }}>
              — Brandon Williams-Orr, North Lawndale → UIUC, Engineering
            </p>
          </div>
        </div>

        {/* ── Community photo gallery ───────────────────────────────────────── */}
        <div className="card card-body" style={{ marginBottom: '1.25rem' }}>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>The journey</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginBottom: '1.25rem' }}>
            Moments from the road — competitions, programs, and the people who helped shape the path. Click any photo to enlarge.
          </p>

          {/* 2×2 grid on desktop, 1-col on mobile */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '0.75rem',
          }}>
            {GALLERY_PHOTOS.map((photo, i) => (
              <button
                key={i}
                onClick={() => openLightbox(i)}
                style={{
                  position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                  aspectRatio: '4/3', border: 'none', padding: 0, cursor: 'pointer',
                  background: photo.fallbackColor,
                  transition: 'transform 180ms, box-shadow 180ms',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-lg)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = ''
                  ;(e.currentTarget as HTMLElement).style.boxShadow = ''
                }}
                aria-label={`View photo: ${photo.alt}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = '0' }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                {/* Fallback placeholder text — only shown when caption exists */}
                {photo.caption && (
                  <div style={{
                    position: 'absolute', inset: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem', fontStyle: 'italic',
                    padding: '0.75rem', textAlign: 'center', pointerEvents: 'none',
                  }}>
                    {photo.caption}
                  </div>
                )}
                {/* Caption overlay */}
                {photo.caption && (
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)',
                    padding: '1.5rem 0.75rem 0.6rem',
                    pointerEvents: 'none',
                  }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'white', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
                      {photo.caption}
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* ── What Branch does ─────────────────────────────────────────────── */}
        <div className="card card-body" style={{ marginBottom: '1.25rem' }}>
          <h2 className="section-title">What Branch does</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--gray-700)' }}>
            <FeatureRow icon="🎯" text="Helps students and families find programs that fit their interests, schedule, and goals" />
            <FeatureRow icon="📋" text="Builds a personalized profile from a short onboarding — no account required to start" />
            <FeatureRow icon="🗂" text="Searchable directory of 38+ real organizations across Chicago and Champaign–Urbana, with source links and verification dates" />
            <FeatureRow icon="🗺" text="Interactive map view showing programs near you with straight-line distance estimates" />
            <FeatureRow icon="✨" text="AI assistant (Ask Branch) powered by a local language model — currently running Ollama / llama3.2 — helps explore options in plain conversation" />
            <FeatureRow icon="🔁" text="Suggests alternative programs and explains why a program matches your profile" />
            <FeatureRow icon="💾" text="Save programs and track them on your device — data stays local to this browser" />
          </div>
        </div>

        {/* ── Organizations ────────────────────────────────────────────────── */}
        <div className="card card-body" style={{ marginBottom: '1.25rem' }}>
          <h2 className="section-title">Organizations in the directory</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginBottom: '1rem' }}>
            The following organizations are listed using publicly available information from their official websites. Branch is not affiliated with or endorsed by these organizations. All program details should be confirmed directly at the official site.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <OrgEntry
              name="The Black Star Project"
              desc="Chicago-based nonprofit focused on improving quality of life in Black and Latino communities through education and community programs."
              url="https://www.blackstarproject.org/"
            />
            <OrgEntry
              name="The BASE Chicago"
              desc="Youth development on Chicago's West Side, with academic support, workforce development, and enrichment programs."
              url="https://www.thebasechi.org/"
            />
            <OrgEntry
              name="After School Matters"
              desc="Chicago's largest provider of out-of-school-time teen programs in arts, communications, sports, and STEM, with paid apprenticeships."
              url="https://afterschoolmatters.org/"
            />
          </div>
        </div>

        {/* ── Stage status ─────────────────────────────────────────────────── */}
        <div className="card card-body" style={{ marginBottom: '1.25rem' }}>
          <h2 className="section-title">What works now</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
            <StageRow stage="✓ Live" label="AI assistant (Ask Branch) — runs on Ollama / llama3.2 locally; falls back to filter mode if Ollama is not running" done />
            <StageRow stage="✓ Live" label="38+ real organizations, 40+ programs across Chicago and Champaign–Urbana with official source links" done />
            <StageRow stage="✓ Live" label="Personalized profile, recommendations, saved programs — stored locally on this device (not synced across devices)" done />
            <StageRow stage="✓ Live" label="Interactive map with real neighborhood coordinates, distance estimates, and near-me sorting" done />
            <StageRow stage="✓ Live" label="Onboarding, region filter, Fuse.js full-text search, interest and goal matching" done />
            <StageRow stage="Planned" label="Authenticated accounts and cross-device sync (requires a backend database)" />
            <StageRow stage="Planned" label="Direct inquiry delivery to organizations (requires organization opt-in and email infrastructure)" />
            <StageRow stage="Planned" label="Organization workspace for staff to manage their own listings" />
          </div>
        </div>

        {/* ── Disclaimers ──────────────────────────────────────────────────── */}
        <div style={{ fontSize: '0.8rem', color: 'var(--gray-400)', lineHeight: 1.6, marginBottom: '2rem' }}>
          <p style={{ marginBottom: '0.5rem' }}>
            Program enrollment statuses, schedules, and eligibility details are sourced from official websites and may not reflect current availability. Always confirm details directly with the organization before applying.
          </p>
          <p style={{ marginBottom: '0.5rem' }}>
            Profile data and saved programs are stored only in your browser's local storage on this device. No data is transmitted to any server except when using the AI assistant, which sends only your interests and goals — never your name, contact details, or precise location.
          </p>
          <p style={{ marginBottom: '0.5rem' }}>
            Branch is not affiliated with any listed organization. Organizations have not verified or endorsed their listings. The inquiry workflow generates a draft message; Branch does not deliver inquiries on your behalf.
          </p>
          <p>
            Branch does not guarantee program availability, admission, or placement. The AI assistant draws only from the program database and does not invent eligibility requirements, deadlines, or staff contacts.
          </p>
        </div>

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <Link to="/explore" className="btn btn-primary">
            Browse programs <ArrowRight size={15} />
          </Link>
          <Link to="/onboarding" className="btn btn-outline">
            Get started
          </Link>
        </div>
      </div>
    </div>
  )
}

function FeatureRow({ icon, text }: { icon: string; text: string }) {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
      <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{icon}</span>
      <span>{text}</span>
    </div>
  )
}

function OrgEntry({ name, desc, url }: { name: string; desc: string; url: string }) {
  return (
    <div style={{ padding: '0.75rem', background: 'var(--gray-50)', borderRadius: 'var(--radius)', border: '1px solid var(--gray-200)' }}>
      <div style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: '0.2rem' }}>{name}</div>
      <p style={{ fontSize: '0.875rem', color: 'var(--gray-600)', marginBottom: '0.5rem' }}>{desc}</p>
      <a href={url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.8rem', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
        <ExternalLink size={12} /> {url}
      </a>
    </div>
  )
}

function StageRow({ stage, label, done }: { stage: string; label: string; done?: boolean }) {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
      <span style={{ width: 10, height: 10, borderRadius: '50%', background: done ? 'var(--green)' : 'var(--gray-300)', flexShrink: 0, marginTop: 4 }} />
      <div>
        <span style={{ fontWeight: 600, color: done ? 'var(--green)' : 'var(--gray-600)' }}>{stage}:</span>{' '}
        <span style={{ color: 'var(--gray-600)' }}>{label}</span>
      </div>
    </div>
  )
}
