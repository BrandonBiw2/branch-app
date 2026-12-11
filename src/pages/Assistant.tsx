import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Sparkles, Send, RefreshCw, Info, CheckCircle, AlertCircle, Loader, ChevronDown, User, X } from 'lucide-react'
import { useAppStore, useActiveProfile } from '../store/appStore'
import type { AssistantMessage, ProgramMatch, SearchFilters } from '../types'
import { matchPrograms, buildMatch } from '../lib/matching'
import { searchPrograms } from '../lib/search'
import { PROGRAMS } from '../data/programs'
import { ProgramCard } from '../components/ProgramCard'

function makeId() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36) }

// ─── AI status hook — polls /api/ai-status every 30s ─────────────────────────
interface AIStatus {
  available: boolean
  provider: string
  model?: string
  reason?: string
  loading: boolean
}

function useAIStatus(): AIStatus {
  const [status, setStatus] = useState<AIStatus>({ available: false, provider: 'unknown', loading: true })

  const check = useCallback(async () => {
    try {
      const r = await fetch('/api/ai-status', { signal: AbortSignal.timeout(5000) })
      if (r.ok) {
        const data = await r.json() as { available: boolean; provider: string; model?: string; reason?: string }
        setStatus({ ...data, loading: false })
      } else {
        setStatus({ available: false, provider: 'unknown', reason: 'Server not responding', loading: false })
      }
    } catch {
      setStatus({ available: false, provider: 'unknown', reason: 'Server not running', loading: false })
    }
  }, [])

  useEffect(() => {
    check()
    const interval = setInterval(check, 30_000)
    return () => clearInterval(interval)
  }, [check])

  return status
}

// ─── Conversational local assistant ──────────────────────────────────────────
// This is NOT a language model — it uses intent detection and database filters.
// Reported accurately to users. When AI_PROVIDER is configured, it routes to
// the real model instead.

interface ConversationContext {
  interests: string[]
  location: string
  free: boolean
  profileInterests: string[]
  region: import('../types').Region
  profile: import('../types').StudentProfile | null
}

function detectIntent(message: string) {
  const lc = message.toLowerCase().replace(/[^\w\s]/g, ' ')
  const words = lc.split(/\s+/)

  return {
    isGreeting: /^(yo+|yoo+|hey+|hi+|hello+|what'?s up|sup|hola|wsg|wassup|brodie|bro)\b/.test(lc) || words.length <= 2 && /^(yo|hey|hi|hello)/.test(lc),
    isHelp: /help|don'?t know|not sure|figur|what should|where do|how do|start|begin/.test(lc),
    isFilm: /film|video|edit|camera|direct|cinema|shoot|footage/.test(lc),
    isPhoto: /photo|photography|photographer|picture|pic/.test(lc),
    isBasketball: /basketball|hoop|court|ball|nba/.test(lc),
    isSports: /sport|football|soccer|track|run|swim|tennis|martial|dance|cheer/.test(lc),
    isMusic: /music|sing|song|dj|rap|beat|instrument|band|choir/.test(lc),
    isTech: /tech|cod(e|ing)|program|software|computer|robot|game|app|website|stem/.test(lc),
    isArt: /art|design|draw|paint|sketch|graphic|fashion|animation/.test(lc),
    isWriting: /writ|journal|poem|poet|story|book|essay|word|spoken/.test(lc),
    isMentorship: /mentor|guide|coach|role model|support|relationship/.test(lc),
    isLeadership: /leader|lead|speak|debate|community|organize|activism/.test(lc),
    isCollegePrep: /college|university|prep|scholarship|application|sat|act|financial aid|fafsa/.test(lc),
    isFree: /free|no cost|affordable|don'?t have money|broke|cost/.test(lc),
    isPaid: /paid|stipend|pay|earn|money|job|internship|work/.test(lc),
    isAlternative: /alternative|something else|other option|full|closed|waitlist|different|instead/.test(lc),
    isHowToApply: /how (do|to|can)|apply|application|sign up|register|join|deadline/.test(lc),
    isCompare: /compare|difference|versus|vs|better|which one/.test(lc),
    isNearMe: /near me|close|nearby|my area|neighborhood|walk|bus|transit/.test(lc),
    isWeekend: /weekend|saturday|sunday/.test(lc),
    isAfterSchool: /after school|afternoon|weekday|3pm|4pm|5pm/.test(lc),
  }
}

function runLocalAssistant(
  userMessage: string,
  profileMatches: ProgramMatch[],
  context: ConversationContext
): { content: string; cards: ProgramMatch[] } {
  const intent = detectIntent(userMessage)
  let content = ''
  let cards: ProgramMatch[] = []

  if (intent.isGreeting) {
    const name = context.profile?.preferredName
    const greetings = [
      name
        ? `Hey ${name}! I can help you find programs that match your interests. What are you looking for today?`
        : "Hey! I can help you find Chicago programs that fit your interests. What are you into — sports, tech, music, film, or something else?",
      "What's up! I'm here to help you find opportunities. What kind of programs are you looking for?",
      "Hey, good to meet you. Tell me what you're interested in and I'll search the directory.",
    ]
    content = greetings[Math.floor(Math.random() * greetings.length)]
    return { content, cards }
  }

  if (intent.isHelp) {
    content = "No worries — let's figure it out together. A few questions:\n\n• Do you enjoy being active outdoors, or more indoors?\n• Are you into creative things like art, music, or film — or more tech and problem-solving?\n• Do you want to meet people, or is more independent work okay?\n\nOr just tell me something you've tried before and liked — even if it wasn't a formal program."
    return { content, cards }
  }

  if (intent.isHowToApply) {
    content = "To apply to a program:\n\n1. Check the program's current enrollment status on its detail page.\n2. Use the 'Official site' link — that's always the most current source.\n3. For programs on Branch, use the Connections tab to draft an inquiry.\n\nEnrollment status and deadlines on this platform may be outdated — always confirm on the official site."
    return { content, cards }
  }

  const interestFilters: Array<[boolean, string[], string, string]> = [
    [intent.isFilm || intent.isPhoto, ['Filmmaking', 'Video Editing', 'Photography', 'Animation'], 'film and photography', 'film'],
    [intent.isBasketball, ['Basketball'], 'basketball', 'basketball'],
    [intent.isSports, ['Basketball', 'Soccer', 'Football', 'Track & Field', 'Swimming', 'Tennis', 'Martial Arts', 'Dance'], 'sports', 'sports'],
    [intent.isMusic, ['Music', 'Singing', 'Songwriting', 'DJing'], 'music', 'music'],
    [intent.isTech, ['Coding / Programming', 'Robotics', 'Game Design', 'Web Design'], 'technology', 'coding'],
    [intent.isArt, ['Visual Art', 'Graphic Design', 'Fashion Design', 'Animation'], 'arts and design', 'art'],
    [intent.isWriting, ['Writing', 'Journalism', 'Public Speaking'], 'writing and spoken word', 'writing'],
    [intent.isMentorship, ['Tutoring / Mentoring', 'Community Service'], 'mentorship', 'mentoring'],
    [intent.isLeadership, ['Leadership', 'Public Speaking', 'Debate'], 'leadership', 'leadership'],
    [intent.isCollegePrep, ['Leadership', 'Tutoring / Mentoring'], 'college preparation', 'college prep'],
  ]

  for (const [matches, interests, label, searchQuery] of interestFilters) {
    if (matches) {
      const searchFilters: SearchFilters = {
        interests,
        goals: [],
        neighborhoods: [],
        days: intent.isWeekend ? ['Saturday', 'Sunday'] : [],
        times: [],
        freeOnly: intent.isFree,
        enrollmentStatuses: [],
        modality: '',
        listingTypes: ['real'],
        region: context.region,
      }
      const searchResults = searchPrograms(searchQuery, searchFilters, context.profile ?? undefined)
      cards = searchResults.slice(0, 3)
      if (cards.length > 0) {
        content = intent.isFree
          ? `Here are free ${label} programs in the directory:`
          : `Here are ${label} programs from the directory:`
        if (cards.some(c => c.warnings.length > 0)) {
          content += '\n\nHeads up: some details like enrollment status are unconfirmed — check the official site for current availability.'
        }
      } else {
        content = `I didn't find specific ${label} programs in the current directory for that search. Try the Explore page, or check After School Matters (afterschoolmatters.org) for a wide range of programs.`
      }
      return { content, cards }
    }
  }

  if (intent.isFree) {
    cards = profileMatches.filter(m => m.program.cost === 'free').slice(0, 4)
    content = cards.length > 0
      ? "Here are free programs from the directory:"
      : "All programs currently in the directory are free or free with stipends. Use the Explore page to browse the full list."
    return { content, cards }
  }

  if (intent.isPaid) {
    cards = profileMatches.filter(m => m.program.stipendAvailable).slice(0, 3)
    content = cards.length > 0
      ? "These programs offer paid stipends or employment:"
      : "After School Matters offers paid apprenticeships for Chicago teens 14–21 — check afterschoolmatters.org for current open sessions."
    return { content, cards }
  }

  if (intent.isAlternative) {
    cards = profileMatches.filter(m => m.program.enrollmentStatus !== 'closed').slice(0, 3)
    content = cards.length > 0
      ? "Here are some alternatives from the directory:"
      : "No clear alternatives in the current directory for that. Try the Explore page to browse all programs, or update your profile to get broader suggestions."
    return { content, cards }
  }

  if (intent.isNearMe) {
    content = "To find programs near you, make sure your neighborhood is set in your profile — I'll use that to rank results. Some programs are citywide (like After School Matters), so they're accessible from most of Chicago.\n\nHere are programs from the current directory:"
    cards = profileMatches.slice(0, 3)
    return { content, cards }
  }

  if (profileMatches.length > 0) {
    cards = profileMatches.slice(0, 3)
    content = "Here are programs from the directory that might fit:"
    if (context.profileInterests.length === 0) {
      content = "I'll show you some programs from the directory. Tell me what you're into and I can narrow this down."
    }
    return { content, cards }
  }

  content = "I couldn't find specific programs matching that in the current directory. Try the Explore page to browse all listings, or tell me more about what you're looking for and I'll help narrow it down."
  return { content, cards }
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function AssistantPage() {
  const activeProfile = useActiveProfile()
  const { assistantSessions, addAssistantMessage, clearAssistantSession, activeProfileId, region, profiles, setActiveProfile } = useAppStore()
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showSwitcher, setShowSwitcher] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const aiStatus = useAIStatus()

  const profileId = activeProfileId ?? 'anonymous'
  const session = assistantSessions[profileId] ?? { profileId, messages: [] }

  const profileMatches = activeProfile
    ? matchPrograms(activeProfile, { includeSample: false, includeDemo: false })
    : []

  const context: ConversationContext = {
    interests: activeProfile?.interests ?? [],
    location: activeProfile?.neighborhood ?? '',
    free: activeProfile?.budgetFreeOnly ?? false,
    profileInterests: activeProfile?.interests ?? [],
    region,
    profile: activeProfile ?? null,
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [session.messages, loading])

  const send = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim()
    if (!text || loading) return
    setInput('')

    const userMsg: AssistantMessage = {
      id: makeId(),
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    }
    addAssistantMessage(profileId, userMsg)
    setLoading(true)

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          profileId,
          profile: activeProfile,
          conversationHistory: session.messages.slice(-8),
        }),
        signal: AbortSignal.timeout(50000),
      })

      if (response.ok) {
        const data = await response.json() as { content: string; programIds?: string[]; provider?: string }
        const aiMsg: AssistantMessage = {
          id: makeId(),
          role: 'assistant',
          content: data.content,
          programCards: data.programIds && activeProfile
            ? data.programIds
                .map(id => {
                  const prog = PROGRAMS.find(p => p.id === id)
                  if (!prog) return null
                  return buildMatch(prog, activeProfile)
                })
                .filter(Boolean) as ProgramMatch[]
            : undefined,
          timestamp: new Date().toISOString(),
        }
        addAssistantMessage(profileId, aiMsg)
        setLoading(false)
        return
      }

      // AI returned an error — show it, then fall back
      const errData = await response.json().catch(() => ({})) as { error?: string; detail?: string }
      if (response.status === 503 || response.status === 429) {
        // Specific errors worth surfacing to user
        const errMsg: AssistantMessage = {
          id: makeId(),
          role: 'assistant',
          content: errData.error ?? 'The AI is temporarily unavailable. Using filter-based search instead.',
          timestamp: new Date().toISOString(),
        }
        addAssistantMessage(profileId, errMsg)
        setLoading(false)
        return
      }
    } catch {
      // Network / timeout — fall through to local
    }

    // Local intent-based fallback
    const { content, cards } = runLocalAssistant(text, profileMatches, context)
    const fallbackMsg: AssistantMessage = {
      id: makeId(),
      role: 'assistant',
      content,
      programCards: cards.length > 0 ? cards : undefined,
      timestamp: new Date().toISOString(),
    }
    addAssistantMessage(profileId, fallbackMsg)
    setLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  const clear = () => {
    if (activeProfileId) clearAssistantSession(activeProfileId)
  }

  const PROMPTS = [
    "Find me a free after-school program",
    "I'm into filmmaking and video editing",
    "I want something that pays a stipend",
    "I'm not sure what I'm interested in",
    "What basketball programs are there?",
    "How do I apply to After School Matters?",
  ]

  const FOLLOW_UPS = [
    "Tell me more about that one",
    "Are there any free options?",
    "What are the application steps?",
    "Any alternatives if that's full?",
    "Which one is best for beginners?",
  ]

  return (
    <div className="page" style={{ paddingBottom: 0 }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100dvh - var(--nav-height) - var(--bottom-nav-height))',
      }}>
        {/* ── Header ── */}
        <div style={{
          background: 'var(--ink)',
          color: 'var(--white)',
          padding: '0 var(--page-px)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          flexShrink: 0,
          height: 56,
        }}>
          <Sparkles size={18} style={{ color: 'var(--cobalt)', flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', lineHeight: 1.2 }}>
              Ask Branch
            </div>
            {activeProfile && (
              <div style={{ fontSize: '0.72rem', opacity: 0.55, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {activeProfile.preferredName}'s profile
              </div>
            )}
          </div>

          {/* Profile switcher (parent view) */}
          {profiles.length > 1 && (
            <div style={{ position: 'relative' }}>
              <button
                className="btn btn-ghost btn-sm"
                style={{ color: 'rgba(255,255,255,0.7)', padding: '0.3rem 0.6rem', gap: '0.3rem', fontSize: '0.78rem' }}
                onClick={() => setShowSwitcher(!showSwitcher)}
              >
                <User size={13} />
                Switch
                <ChevronDown size={11} />
              </button>
              {showSwitcher && (
                <>
                  <div style={{ position: 'fixed', inset: 0, zIndex: 199 }} onClick={() => setShowSwitcher(false)} />
                  <div style={{
                    position: 'absolute', right: 0, top: '110%',
                    background: 'var(--white)', borderRadius: 'var(--radius)',
                    boxShadow: 'var(--shadow-xl)', minWidth: 180, zIndex: 200,
                    border: '1px solid var(--gray-200)', overflow: 'hidden',
                  }}>
                    {profiles.map(p => (
                      <button
                        key={p.id}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '0.5rem',
                          width: '100%', padding: '0.6rem 0.9rem', fontSize: '0.875rem',
                          fontWeight: p.id === activeProfileId ? 700 : 400,
                          color: p.id === activeProfileId ? 'var(--cobalt)' : 'var(--gray-700)',
                          background: p.id === activeProfileId ? 'var(--cobalt-pale)' : 'transparent',
                          border: 'none', cursor: 'pointer', textAlign: 'left',
                        }}
                        onClick={() => { setActiveProfile(p.id); setShowSwitcher(false) }}
                      >
                        <div style={{
                          width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                          background: p.id === activeProfileId ? 'var(--cobalt)' : 'var(--gray-200)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.72rem', fontWeight: 800,
                          color: p.id === activeProfileId ? 'var(--white)' : 'var(--gray-600)',
                        }}>
                          {(p.preferredName || '?')[0].toUpperCase()}
                        </div>
                        {p.preferredName || 'Unnamed'}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Profile context toggle */}
          {activeProfile && (
            <button
              className="btn btn-ghost btn-sm"
              style={{ color: 'rgba(255,255,255,0.6)', padding: '0.3rem 0.5rem' }}
              onClick={() => setShowProfile(!showProfile)}
              title={showProfile ? 'Hide profile' : 'Show profile context'}
            >
              <Info size={15} />
            </button>
          )}

          {/* Clear conversation */}
          {session.messages.length > 0 && (
            <button
              className="btn btn-ghost btn-sm"
              style={{ color: 'rgba(255,255,255,0.4)', padding: '0.3rem 0.5rem' }}
              onClick={clear}
              title="Clear conversation"
            >
              <RefreshCw size={14} />
            </button>
          )}
        </div>

        {/* ── AI Status bar ── */}
        <div style={{
          background: 'var(--surface-2)',
          padding: '0.4rem var(--page-px)',
          borderBottom: '1px solid var(--gray-200)',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.74rem',
          color: 'var(--gray-500)',
        }}>
          {aiStatus.loading ? (
            <><Loader size={11} style={{ animation: 'spin 1s linear infinite' }} /><span>Checking AI status…</span></>
          ) : aiStatus.available ? (
            <>
              <CheckCircle size={11} style={{ color: 'var(--green)', flexShrink: 0 }} />
              <span style={{ color: 'var(--green)', fontWeight: 600 }}>AI active</span>
              <span>· {aiStatus.provider}{aiStatus.model ? ` / ${aiStatus.model}` : ''}</span>
            </>
          ) : (
            <>
              <AlertCircle size={11} style={{ color: 'var(--yellow)', flexShrink: 0 }} />
              <span style={{ color: 'var(--yellow)', fontWeight: 600 }}>Filter mode</span>
              <span>· {aiStatus.reason ?? 'AI not configured'}</span>
            </>
          )}
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>

        {/* ── Profile context panel (expandable) ── */}
        {showProfile && activeProfile && (
          <div style={{
            background: 'var(--cobalt-pale)',
            borderBottom: '1px solid #bfdbfe',
            padding: '0.75rem var(--page-px)',
            flexShrink: 0,
            fontSize: '0.8rem',
            color: '#1e40af',
            lineHeight: 1.5,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Active profile — {activeProfile.preferredName}
              </span>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#3b82f6', padding: 2 }} onClick={() => setShowProfile(false)}>
                <X size={13} />
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem 1.25rem' }}>
              {activeProfile.age && <span>Age {activeProfile.age}{activeProfile.grade ? ` · ${activeProfile.grade}` : ''}</span>}
              {activeProfile.neighborhood && <span>📍 {activeProfile.neighborhood}</span>}
              {activeProfile.interests.length > 0 && <span>Interests: {activeProfile.interests.slice(0, 4).join(', ')}{activeProfile.interests.length > 4 ? ` +${activeProfile.interests.length - 4}` : ''}</span>}
              {activeProfile.availableDays.length > 0 && <span>Available: {activeProfile.availableDays.slice(0, 3).join(', ')}</span>}
              {activeProfile.budgetFreeOnly && <span>🏷️ Free programs only</span>}
            </div>
          </div>
        )}

        {/* ── Messages area ── */}
        <div className="chat-messages" style={{ flex: 1, background: 'var(--surface)' }}>

          {/* Empty state with prompt chips */}
          {session.messages.length === 0 && (
            <div style={{ padding: '1.25rem 0.5rem', maxWidth: 480, margin: '0 auto', width: '100%' }}>
              <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
                <div style={{
                  width: 52, height: 52, borderRadius: '50%', background: 'var(--cobalt)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 0.75rem',
                }}>
                  <Sparkles size={22} style={{ color: 'var(--white)' }} />
                </div>
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--ink)', marginBottom: '0.3rem', fontSize: '1.1rem' }}>
                  {activeProfile ? `Hey ${activeProfile.preferredName} — how can I help?` : 'Hey — how can I help?'}
                </p>
                <p style={{ fontSize: '0.84rem', color: 'var(--gray-500)' }}>
                  {aiStatus.available
                    ? 'AI is ready. Ask me anything about programs in the directory.'
                    : 'Using filter-based search. I can still find programs from the directory.'}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.1rem', paddingLeft: '0.1rem' }}>
                  Try asking
                </div>
                {PROMPTS.map(prompt => (
                  <button
                    key={prompt}
                    style={{
                      textAlign: 'left',
                      padding: '0.6rem 0.9rem',
                      background: 'var(--white)',
                      border: '1.5px solid var(--gray-200)',
                      borderRadius: 'var(--radius)',
                      fontSize: '0.875rem',
                      color: 'var(--gray-700)',
                      cursor: 'pointer',
                      transition: 'border-color 150ms, background 150ms',
                      fontFamily: 'var(--font-ui)',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cobalt)'; e.currentTarget.style.color = 'var(--cobalt)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.color = 'var(--gray-700)' }}
                    onClick={() => { setInput(prompt); inputRef.current?.focus() }}
                  >
                    "{prompt}"
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {session.messages.map(msg => <ChatMessage key={msg.id} message={msg} />)}

          {/* Typing indicator */}
          {loading && (
            <div className="chat-bubble assistant" style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '0.75rem 1rem' }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{
                  width: 7, height: 7, borderRadius: '50%',
                  background: 'var(--gray-300)',
                  animation: `typingBounce 1.2s ${i * 0.2}s ease-in-out infinite`,
                  display: 'inline-block',
                }} />
              ))}
              <style>{`@keyframes typingBounce{0%,80%,100%{transform:scale(0.7);opacity:0.4}40%{transform:scale(1);opacity:1}}`}</style>
            </div>
          )}

          {/* Follow-up chips (shown after at least 1 exchange) */}
          {session.messages.length >= 2 && !loading && (
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: '0.4rem',
              padding: '0 0.5rem 0.25rem',
            }}>
              {FOLLOW_UPS.map(q => (
                <button
                  key={q}
                  style={{
                    padding: '0.3rem 0.75rem',
                    background: 'var(--white)',
                    border: '1.5px solid var(--gray-200)',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.78rem',
                    color: 'var(--gray-600)',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-ui)',
                    transition: 'border-color 150ms',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cobalt)'; e.currentTarget.style.color = 'var(--cobalt)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.color = 'var(--gray-600)' }}
                  onClick={() => send(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ── Input bar ── */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          padding: '0.65rem var(--page-px)',
          borderTop: '1px solid var(--gray-200)',
          background: 'var(--white)',
          flexShrink: 0,
        }}>
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              activeProfile
                ? `Ask about programs for ${activeProfile.preferredName}…`
                : 'Ask about Chicago programs…'
            }
            disabled={loading}
            style={{
              flex: 1,
              padding: '0.65rem 1rem',
              border: '1.5px solid var(--gray-200)',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.95rem',
              outline: 'none',
              transition: 'border-color 150ms',
            }}
            onFocus={e => { e.target.style.borderColor = 'var(--ink)' }}
            onBlur={e => { e.target.style.borderColor = 'var(--gray-200)' }}
          />
          <button
            className="btn btn-primary btn-pill"
            style={{ padding: '0.65rem 0.9rem', flexShrink: 0 }}
            onClick={() => send()}
            disabled={!input.trim() || loading}
            aria-label="Send"
          >
            {loading ? <Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> : <Send size={16} />}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Individual chat message ──────────────────────────────────────────────────
function ChatMessage({ message }: { message: AssistantMessage }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <div
        className={`chat-bubble ${message.role}`}
        style={{ whiteSpace: 'pre-line' }}
      >
        {message.content}
      </div>
      {message.programCards && message.programCards.length > 0 && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          maxWidth: 'min(90%, 420px)',
          alignSelf: 'flex-start',
        }}>
          {message.programCards.map(m => (
            <ProgramCard key={m.program.id} match={m} showReasons compact />
          ))}
        </div>
      )}
    </div>
  )
}
