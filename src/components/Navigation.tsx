import React, { useState, useEffect } from 'react'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { Home, Compass, Bookmark, MessageCircle, User, ChevronDown, Sparkles, MapPin, ClipboardList } from 'lucide-react'
import { useAppStore, useActiveProfile } from '../store/appStore'
import { clsx } from 'clsx'

export function TopNav() {
  const { profiles, activeProfileId, setActiveProfile, demoModeActive, onboardingComplete, region, setRegion } = useAppStore()
  const activeProfile = useActiveProfile()
  const location = useLocation()
  const navigate = useNavigate()
  const [showSwitcher, setShowSwitcher] = useState(false)
  const [showRegionMenu, setShowRegionMenu] = useState(false)

  const regionLabels: Record<string, string> = {
    'chicago': 'Chicago',
    'champaign-urbana': 'Champaign–Urbana',
    'both': 'Both regions',
  }

  return (
    <nav className="top-nav solid">
      {/* Logo */}
      <Link to="/" className="nav-logo dark-bg">
        Branch
      </Link>

      {/* Demo badge */}
      {demoModeActive && (
        <span className="badge badge-demo" style={{ flexShrink: 0 }}>Demo</span>
      )}

      {/* Desktop nav links */}
      <div className="desktop-nav" style={{ gap: '0.1rem' }}>
        <NavLink to="/" end className={({ isActive }) => clsx('nav-link', isActive && 'active')}>
          Home
        </NavLink>
        <NavLink to="/explore" className={({ isActive }) => clsx('nav-link', isActive && 'active')}>
          Discover
        </NavLink>
        <NavLink to="/organizations" className={({ isActive }) => clsx('nav-link', isActive && 'active')}>
          Organizations
        </NavLink>
        <NavLink to="/opportunities" className={({ isActive }) => clsx('nav-link', isActive && 'active')}>
          My Opportunities
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => clsx('nav-link', isActive && 'active')}>
          My Story
        </NavLink>
        <NavLink to="/saved" className={({ isActive }) => clsx('nav-link', isActive && 'active')}>
          Saved
        </NavLink>
        <NavLink
          to="/assistant"
          className={({ isActive }) => clsx('nav-link', isActive && 'active')}
          style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: '0.3rem',
            color: isActive ? 'var(--white)' : 'rgba(255,255,255,0.75)',
          })}
        >
          <Sparkles size={13} style={{ color: 'var(--cobalt)' }} />
          Ask
        </NavLink>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Region selector */}
      <div className="desktop-nav" style={{ position: 'relative' }}>
        <button
          className="btn btn-ghost btn-sm"
          style={{ color: 'rgba(255,255,255,0.8)', padding: '0.4rem 0.75rem', gap: '0.35rem', fontSize: '0.84rem', fontWeight: 600 }}
          onClick={() => setShowRegionMenu(!showRegionMenu)}
          aria-expanded={showRegionMenu}
          aria-label="Select region"
        >
          <MapPin size={13} style={{ color: 'var(--cobalt)', flexShrink: 0 }} />
          {regionLabels[region ?? 'chicago']}
          <ChevronDown size={12} />
        </button>

        {showRegionMenu && (
          <>
            <div style={{ position: 'fixed', inset: 0, zIndex: 199 }} onClick={() => setShowRegionMenu(false)} />
            <div style={{
              position: 'absolute', right: 0, top: '110%',
              background: 'var(--white)', borderRadius: 'var(--radius)',
              boxShadow: 'var(--shadow-xl)', minWidth: 180, zIndex: 200,
              border: '1px solid var(--gray-200)', overflow: 'hidden',
            }}>
              {(['chicago', 'champaign-urbana', 'both'] as const).map((r) => (
                <button
                  key={r}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.6rem',
                    width: '100%', textAlign: 'left', padding: '0.65rem 1rem',
                    fontSize: '0.88rem', fontWeight: (region ?? 'chicago') === r ? 700 : 400,
                    color: (region ?? 'chicago') === r ? 'var(--cobalt)' : 'var(--gray-700)',
                    background: (region ?? 'chicago') === r ? 'var(--cobalt-pale)' : 'transparent',
                    border: 'none', cursor: 'pointer',
                  }}
                  onClick={() => { setRegion(r); setShowRegionMenu(false) }}
                >
                  <MapPin size={13} style={{ color: 'var(--cobalt)', flexShrink: 0 }} />
                  {regionLabels[r]}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Profile / avatar */}
      {profiles.length > 0 && (
        <div style={{ position: 'relative', marginLeft: '0.25rem' }}>
          <button
            className="btn btn-ghost btn-sm"
            style={{ color: 'rgba(255,255,255,0.8)', padding: '0.4rem 0.5rem', gap: '0.3rem' }}
            onClick={() => setShowSwitcher(!showSwitcher)}
            aria-expanded={showSwitcher}
            aria-label="Switch profile"
          >
            <div style={{
              width: 30, height: 30, borderRadius: '50%',
              background: 'var(--cobalt)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.8rem', color: 'var(--white)',
              flexShrink: 0,
            }}>
              {(activeProfile?.preferredName || '?')[0].toUpperCase()}
            </div>
            <ChevronDown size={12} className="desktop-nav" />
          </button>

          {showSwitcher && (
            <>
              <div style={{ position: 'fixed', inset: 0, zIndex: 199 }} onClick={() => setShowSwitcher(false)} />
              <div style={{
                position: 'absolute', right: 0, top: '110%',
                background: 'var(--white)', borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-xl)', minWidth: 200, zIndex: 200,
                border: '1px solid var(--gray-200)', overflow: 'hidden',
              }}>
                <div style={{ padding: '0.6rem 1rem', borderBottom: '1px solid var(--gray-100)', fontSize: '0.72rem', color: 'var(--gray-500)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Profiles
                </div>
                {profiles.map((p) => (
                  <button
                    key={p.id}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.6rem',
                      width: '100%', textAlign: 'left', padding: '0.65rem 1rem',
                      fontSize: '0.9rem', fontWeight: p.id === activeProfileId ? 700 : 400,
                      color: p.id === activeProfileId ? 'var(--ink)' : 'var(--gray-700)',
                      background: p.id === activeProfileId ? 'var(--gray-50)' : 'transparent',
                      border: 'none', cursor: 'pointer',
                    }}
                    onClick={() => { setActiveProfile(p.id); setShowSwitcher(false) }}
                  >
                    <div style={{
                      width: 28, height: 28, borderRadius: '50%',
                      background: p.id === activeProfileId ? 'var(--cobalt)' : 'var(--gray-200)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 800, fontSize: '0.78rem',
                      color: p.id === activeProfileId ? 'var(--white)' : 'var(--gray-600)',
                      flexShrink: 0,
                    }}>
                      {(p.preferredName || '?')[0].toUpperCase()}
                    </div>
                    <div>
                      <div>{p.preferredName || 'Unnamed'}</div>
                      {p.age && <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)', fontWeight: 400 }}>Age {p.age}{p.grade ? ` · ${p.grade}` : ''}</div>}
                    </div>
                    {p.id === activeProfileId && <span style={{ marginLeft: 'auto', color: 'var(--cobalt)', fontSize: '0.72rem', fontWeight: 700 }}>Active</span>}
                  </button>
                ))}
                <div style={{ borderTop: '1px solid var(--gray-100)' }}>
                  <button
                    style={{ display: 'block', width: '100%', textAlign: 'left', padding: '0.6rem 1rem', fontSize: '0.84rem', color: 'var(--cobalt)', fontWeight: 600, background: 'transparent', border: 'none', cursor: 'pointer' }}
                    onClick={() => { setShowSwitcher(false); navigate('/profile') }}
                  >
                    Manage profiles →
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Get started (no profile) */}
      {profiles.length === 0 && (
        <Link to="/onboarding" className="btn btn-sm btn-primary btn-pill" style={{ flexShrink: 0 }}>
          Get started
        </Link>
      )}
    </nav>
  )
}

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <NavLink to="/" end className={({ isActive }) => clsx('bottom-nav-item', isActive && 'active')}>
        <Home size={21} /> For You
      </NavLink>
      <NavLink to="/explore" className={({ isActive }) => clsx('bottom-nav-item', isActive && 'active')}>
        <Compass size={21} /> Discover
      </NavLink>
      <NavLink to="/assistant" className={({ isActive }) => clsx('bottom-nav-item', isActive && 'active')}
        style={({ isActive }) => ({ color: isActive ? 'var(--cobalt)' : '' })}>
        <Sparkles size={21} /> Ask
      </NavLink>
      <NavLink to="/opportunities" className={({ isActive }) => clsx('bottom-nav-item', isActive && 'active')}>
        <ClipboardList size={21} /> Track
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => clsx('bottom-nav-item', isActive && 'active')}>
        <User size={21} /> Profile
      </NavLink>
    </nav>
  )
}
