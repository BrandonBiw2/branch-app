import { create } from 'zustand'
import type { StudentProfile, AssistantSession, AssistantMessage, Region } from '../types'
import { DEMO_STUDENT } from '../lib/matching'

// ─── Program tracking types ───────────────────────────────────────────────────
export type ProgramInterestStatus =
  | 'interested'
  | 'want-to-apply'
  | 'planning-to-contact'
  | 'applied'
  | 'participating'
  | 'no-longer-interested'

export interface ChecklistItem {
  id: string
  label: string
  checked: boolean
  completedAt?: string
}

export interface ProgramTracking {
  programId: string
  status?: ProgramInterestStatus
  statusUpdatedAt?: string
  note?: string
  targetDate?: string // user-set, not from program source
  checklist: ChecklistItem[]
}

export interface RecentlyViewed {
  programId: string
  viewedAt: string
}

// ─── Region persistence ───────────────────────────────────────────────────────
const REGION_KEY = 'nextup_region_v1'
function loadRegion(): Region {
  try {
    const v = localStorage.getItem(REGION_KEY)
    if (v === 'chicago' || v === 'champaign-urbana' || v === 'both') return v
  } catch { /* ignore */ }
  return 'chicago'
}
function saveRegion(r: Region) {
  try { localStorage.setItem(REGION_KEY, r) } catch { /* ignore */ }
}

// ─── Profile helpers ──────────────────────────────────────────────────────────
function makeId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}

function newProfile(overrides: Partial<StudentProfile> = {}): StudentProfile {
  return {
    id: makeId(),
    preferredName: '',
    interests: [],
    goals: [],
    previousExperiences: [],
    newActivitiesToExplore: [],
    availableDays: [],
    availableTimes: [],
    budgetFreeOnly: false,
    interestedInPaid: false,
    modalityPreference: 'either',
    savedProgramIds: [],
    feedbackByProgramId: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  }
}

// ─── App State ────────────────────────────────────────────────────────────────
interface AppState {
  // Onboarding
  onboardingComplete: boolean
  onboardingRole: 'myself' | 'my-child' | 'someone-i-support' | null
  setOnboardingRole: (role: AppState['onboardingRole']) => void
  completeOnboarding: () => void
  resetOnboarding: () => void

  // Active profile
  profiles: StudentProfile[]
  activeProfileId: string | null
  activeProfile: StudentProfile | null

  // Profile management
  addProfile: (profile: Partial<StudentProfile>) => StudentProfile
  updateProfile: (id: string, updates: Partial<StudentProfile>) => void
  deleteProfile: (id: string) => void
  setActiveProfile: (id: string) => void

  // Save / feedback
  saveProgram: (profileId: string, programId: string) => void
  unsaveProgram: (profileId: string, programId: string) => void
  setFeedback: (
    profileId: string,
    programId: string,
    signal: StudentProfile['feedbackByProgramId'][string]['signal'] | null
  ) => void

  // Demo mode
  demoModeActive: boolean
  activateDemoMode: () => void
  deactivateDemoMode: () => void

  // Region
  region: Region
  setRegion: (r: Region) => void

  // AI Assistant sessions (per profile)
  assistantSessions: Record<string, AssistantSession>
  addAssistantMessage: (profileId: string, message: AssistantMessage) => void
  clearAssistantSession: (profileId: string) => void

  // Program tracking (per profile)
  trackingByProfile: Record<string, Record<string, ProgramTracking>>
  setTrackingStatus: (profileId: string, programId: string, status: ProgramInterestStatus | undefined) => void
  updateTracking: (profileId: string, programId: string, updates: Partial<ProgramTracking>) => void
  toggleChecklistItem: (profileId: string, programId: string, itemId: string) => void
  updateChecklistItem: (profileId: string, programId: string, itemId: string, label: string) => void
  addChecklistItem: (profileId: string, programId: string, label: string) => void
  removeChecklistItem: (profileId: string, programId: string, itemId: string) => void

  // Recently viewed (per profile)
  recentlyViewedByProfile: Record<string, RecentlyViewed[]>
  recordView: (profileId: string, programId: string) => void
  clearRecentlyViewed: (profileId: string) => void
}

// ─── Persistence helpers ─────────────────────────────────────────────────────
const STORAGE_KEY = 'nextup_state_v1'

function loadFromStorage(): Partial<AppState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

function saveToStorage(state: Partial<AppState>) {
  try {
    const { profiles, activeProfileId, onboardingComplete, onboardingRole, demoModeActive, assistantSessions, trackingByProfile, recentlyViewedByProfile } = state
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ profiles, activeProfileId, onboardingComplete, onboardingRole, demoModeActive, assistantSessions, trackingByProfile, recentlyViewedByProfile })
    )
  } catch {
    // ignore
  }
}

const persisted = loadFromStorage()

// ─── Store ────────────────────────────────────────────────────────────────────
export const useAppStore = create<AppState>((set, get) => ({
  onboardingComplete: persisted.onboardingComplete ?? false,
  onboardingRole: persisted.onboardingRole ?? null,
  profiles: persisted.profiles ?? [],
  activeProfileId: persisted.activeProfileId ?? null,
  activeProfile: null,
  demoModeActive: persisted.demoModeActive ?? false,
  assistantSessions: persisted.assistantSessions ?? {},
  trackingByProfile: (persisted as Partial<AppState>).trackingByProfile ?? {},
  recentlyViewedByProfile: (persisted as Partial<AppState>).recentlyViewedByProfile ?? {},
  region: loadRegion(),

  setRegion: (r) => {
    saveRegion(r)
    set({ region: r })
  },

  setOnboardingRole: (role) => {
    set({ onboardingRole: role })
  },

  completeOnboarding: () => {
    set({ onboardingComplete: true })
    saveToStorage(get())
  },

  resetOnboarding: () => {
    set({ onboardingComplete: false, onboardingRole: null })
    saveToStorage(get())
  },

  addProfile: (data) => {
    const profile = newProfile(data)
    set((state) => {
      const profiles = [...state.profiles, profile]
      const activeProfileId = profiles.length === 1 ? profile.id : state.activeProfileId
      const newState = { profiles, activeProfileId, activeProfile: profiles.find(p => p.id === activeProfileId) ?? null }
      saveToStorage({ ...state, ...newState })
      return newState
    })
    return profile
  },

  updateProfile: (id, updates) => {
    set((state) => {
      const profiles = state.profiles.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
      )
      const activeProfile = profiles.find((p) => p.id === state.activeProfileId) ?? null
      saveToStorage({ ...state, profiles })
      return { profiles, activeProfile }
    })
  },

  deleteProfile: (id) => {
    set((state) => {
      const profiles = state.profiles.filter((p) => p.id !== id)
      const activeProfileId =
        state.activeProfileId === id ? (profiles[0]?.id ?? null) : state.activeProfileId
      const activeProfile = profiles.find((p) => p.id === activeProfileId) ?? null
      saveToStorage({ ...state, profiles, activeProfileId })
      return { profiles, activeProfileId, activeProfile }
    })
  },

  setActiveProfile: (id) => {
    set((state) => {
      const activeProfile = state.profiles.find((p) => p.id === id) ?? null
      saveToStorage({ ...state, activeProfileId: id })
      return { activeProfileId: id, activeProfile }
    })
  },

  saveProgram: (profileId, programId) => {
    const { profiles } = get()
    const profile = profiles.find((p) => p.id === profileId)
    if (!profile || profile.savedProgramIds.includes(programId)) return
    const updated = { savedProgramIds: [...profile.savedProgramIds, programId] }
    get().updateProfile(profileId, updated)
  },

  unsaveProgram: (profileId, programId) => {
    const { profiles } = get()
    const profile = profiles.find((p) => p.id === profileId)
    if (!profile) return
    const updated = { savedProgramIds: profile.savedProgramIds.filter((id) => id !== programId) }
    get().updateProfile(profileId, updated)
  },

  setFeedback: (profileId, programId, signal) => {
    const { profiles } = get()
    const profile = profiles.find((p) => p.id === profileId)
    if (!profile) return
    const feedbackByProgramId = { ...profile.feedbackByProgramId }
    if (signal === null) {
      delete feedbackByProgramId[programId]
    } else {
      feedbackByProgramId[programId] = { signal, timestamp: new Date().toISOString() }
    }
    get().updateProfile(profileId, { feedbackByProgramId })
  },

  activateDemoMode: () => {
    const existing = get().profiles.find((p) => p.id === 'demo-student-alex')
    if (!existing) {
      set((state) => {
        const profiles = [...state.profiles, DEMO_STUDENT]
        saveToStorage({ ...state, profiles, demoModeActive: true, activeProfileId: DEMO_STUDENT.id })
        return { profiles, demoModeActive: true, activeProfileId: DEMO_STUDENT.id, activeProfile: DEMO_STUDENT }
      })
    } else {
      set((state) => {
        saveToStorage({ ...state, demoModeActive: true, activeProfileId: DEMO_STUDENT.id })
        return { demoModeActive: true, activeProfileId: DEMO_STUDENT.id, activeProfile: existing }
      })
    }
  },

  deactivateDemoMode: () => {
    set((state) => {
      const profiles = state.profiles.filter((p) => p.id !== 'demo-student-alex')
      const activeProfileId = profiles[0]?.id ?? null
      const activeProfile = profiles.find((p) => p.id === activeProfileId) ?? null
      saveToStorage({ ...state, profiles, demoModeActive: false, activeProfileId })
      return { profiles, demoModeActive: false, activeProfileId, activeProfile }
    })
  },

  addAssistantMessage: (profileId, message) => {
    set((state) => {
      const existing = state.assistantSessions[profileId] ?? { profileId, messages: [] }
      const sessions = {
        ...state.assistantSessions,
        [profileId]: { ...existing, messages: [...existing.messages, message] },
      }
      saveToStorage({ ...state, assistantSessions: sessions })
      return { assistantSessions: sessions }
    })
  },

  clearAssistantSession: (profileId) => {
    set((state) => {
      const sessions = { ...state.assistantSessions }
      delete sessions[profileId]
      saveToStorage({ ...state, assistantSessions: sessions })
      return { assistantSessions: sessions }
    })
  },

  // ── Program tracking ────────────────────────────────────────────────────────
  setTrackingStatus: (profileId, programId, status) => {
    set((state) => {
      const profileTracking = { ...(state.trackingByProfile[profileId] ?? {}) }
      const existing = profileTracking[programId] ?? { programId, checklist: [] }
      profileTracking[programId] = {
        ...existing,
        status,
        statusUpdatedAt: new Date().toISOString(),
      }
      const trackingByProfile = { ...state.trackingByProfile, [profileId]: profileTracking }
      saveToStorage({ ...state, trackingByProfile })
      return { trackingByProfile }
    })
  },

  updateTracking: (profileId, programId, updates) => {
    set((state) => {
      const profileTracking = { ...(state.trackingByProfile[profileId] ?? {}) }
      const existing = profileTracking[programId] ?? { programId, checklist: [] }
      profileTracking[programId] = { ...existing, ...updates }
      const trackingByProfile = { ...state.trackingByProfile, [profileId]: profileTracking }
      saveToStorage({ ...state, trackingByProfile })
      return { trackingByProfile }
    })
  },

  toggleChecklistItem: (profileId, programId, itemId) => {
    set((state) => {
      const profileTracking = { ...(state.trackingByProfile[profileId] ?? {}) }
      const existing = profileTracking[programId] ?? { programId, checklist: [] }
      const checklist = existing.checklist.map(item =>
        item.id === itemId
          ? { ...item, checked: !item.checked, completedAt: !item.checked ? new Date().toISOString() : undefined }
          : item
      )
      profileTracking[programId] = { ...existing, checklist }
      const trackingByProfile = { ...state.trackingByProfile, [profileId]: profileTracking }
      saveToStorage({ ...state, trackingByProfile })
      return { trackingByProfile }
    })
  },

  updateChecklistItem: (profileId, programId, itemId, label) => {
    set((state) => {
      const profileTracking = { ...(state.trackingByProfile[profileId] ?? {}) }
      const existing = profileTracking[programId] ?? { programId, checklist: [] }
      const checklist = existing.checklist.map(item => item.id === itemId ? { ...item, label } : item)
      profileTracking[programId] = { ...existing, checklist }
      const trackingByProfile = { ...state.trackingByProfile, [profileId]: profileTracking }
      saveToStorage({ ...state, trackingByProfile })
      return { trackingByProfile }
    })
  },

  addChecklistItem: (profileId, programId, label) => {
    set((state) => {
      const profileTracking = { ...(state.trackingByProfile[profileId] ?? {}) }
      const existing = profileTracking[programId] ?? { programId, checklist: [] }
      const newItem = { id: Math.random().toString(36).slice(2), label, checked: false }
      profileTracking[programId] = { ...existing, checklist: [...existing.checklist, newItem] }
      const trackingByProfile = { ...state.trackingByProfile, [profileId]: profileTracking }
      saveToStorage({ ...state, trackingByProfile })
      return { trackingByProfile }
    })
  },

  removeChecklistItem: (profileId, programId, itemId) => {
    set((state) => {
      const profileTracking = { ...(state.trackingByProfile[profileId] ?? {}) }
      const existing = profileTracking[programId] ?? { programId, checklist: [] }
      profileTracking[programId] = { ...existing, checklist: existing.checklist.filter(i => i.id !== itemId) }
      const trackingByProfile = { ...state.trackingByProfile, [profileId]: profileTracking }
      saveToStorage({ ...state, trackingByProfile })
      return { trackingByProfile }
    })
  },

  // ── Recently viewed ─────────────────────────────────────────────────────────
  recordView: (profileId, programId) => {
    set((state) => {
      const existing = state.recentlyViewedByProfile[profileId] ?? []
      const filtered = existing.filter(v => v.programId !== programId)
      const updated = [{ programId, viewedAt: new Date().toISOString() }, ...filtered].slice(0, 50)
      const recentlyViewedByProfile = { ...state.recentlyViewedByProfile, [profileId]: updated }
      saveToStorage({ ...state, recentlyViewedByProfile })
      return { recentlyViewedByProfile }
    })
  },

  clearRecentlyViewed: (profileId) => {
    set((state) => {
      const recentlyViewedByProfile = { ...state.recentlyViewedByProfile }
      delete recentlyViewedByProfile[profileId]
      saveToStorage({ ...state, recentlyViewedByProfile })
      return { recentlyViewedByProfile }
    })
  },
}))

// ─── Derived selectors ────────────────────────────────────────────────────────
export function useActiveProfile(): StudentProfile | null {
  const { profiles, activeProfileId } = useAppStore()
  return profiles.find((p) => p.id === activeProfileId) ?? null
}
