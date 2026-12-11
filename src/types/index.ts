// ─── Interest & Goal categories ───────────────────────────────────────────────
export const INTEREST_OPTIONS = [
  'Basketball', 'Soccer', 'Football', 'Track & Field', 'Swimming', 'Tennis',
  'Volleyball', 'Martial Arts', 'Dance', 'Cheerleading',
  'Music', 'Singing', 'Songwriting', 'DJing',
  'Photography', 'Filmmaking', 'Video Editing', 'Animation',
  'Visual Art', 'Graphic Design', 'Fashion Design',
  'Coding / Programming', 'Robotics', 'Game Design', 'Web Design',
  'Science', 'Math', 'Writing', 'Journalism', 'Public Speaking', 'Debate',
  'Cooking', 'Entrepreneurship', 'Community Service', 'Leadership',
  'Tutoring / Mentoring', 'Theater / Acting', 'Modeling',
  "I'm still figuring it out",
] as const

export const GOAL_OPTIONS = [
  'Get college-ready', 'Earn a scholarship', 'Build a career path',
  'Develop a skill', 'Explore new interests', 'Find mentorship',
  'Make friends / build community', 'Earn money', 'Give back to my community',
  'Stay busy and productive', 'Prepare for a specific career',
  "I'm not sure yet",
] as const

export const EXPERIENCE_OPTIONS = [
  'Sports teams', 'Music lessons', 'School clubs', 'Student government',
  'Tutoring / academic support', 'Mentoring younger students',
  'Volunteering', 'Community organizing', 'Part-time job', 'Internship',
  'Coding or tech programs', 'Arts programs', 'Filmmaking or photography',
  'Leadership programs', 'College prep programs',
  'No prior program experience',
] as const

export const DAY_OPTIONS = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
] as const

export const TIME_OPTIONS = [
  'Early morning (before 9am)', 'Morning (9am–12pm)', 'Afternoon (12pm–5pm)',
  'Evening (5pm–8pm)', 'Weekends only',
] as const

export const CHICAGO_NEIGHBORHOODS = [
  'Austin', 'Bridgeport', 'Brighton Park', 'Bronzeville', 'Chatham',
  'Chicago Lawn', 'East Garfield Park', 'Englewood', 'Garfield Ridge',
  'Grand Crossing', 'Humboldt Park', 'Hyde Park', 'Jefferson Park',
  'Lincoln Park', 'Logan Square', 'Loop / Downtown', 'Lawndale (North)',
  'Lawndale (South)', 'Morgan Park', 'Near North Side', 'Near South Side',
  'New City / Back of the Yards', 'Pilsen', 'Pullman', 'Rogers Park',
  'Roseland', 'South Shore', 'Uptown', 'Washington Park',
  'West Englewood', 'West Garfield Park', 'West Town', 'Woodlawn',
  'Other / Not listed',
] as const

// ─── Student Profile ──────────────────────────────────────────────────────────
export interface StudentProfile {
  id: string
  preferredName: string
  age?: number
  grade?: string
  neighborhood?: string
  zipCode?: string
  interests: string[]
  goals: string[]
  previousExperiences: string[]
  newActivitiesToExplore: string[]
  availableDays: string[]
  availableTimes: string[]
  preferredStartPeriod?: string
  budgetFreeOnly: boolean
  interestedInPaid: boolean
  maxTravelMinutes?: number
  modalityPreference: 'in-person' | 'virtual' | 'either'
  accessibilityNotes?: string
  languagePreference?: string
  ownDescription?: string
  generatedSummary?: string
  summaryLastUpdated?: string
  savedProgramIds: string[]
  feedbackByProgramId: Record<string, ProgramFeedback>
  createdAt: string
  updatedAt: string
}

export interface ProgramFeedback {
  signal: 'interested' | 'too-far' | 'wrong-schedule' | 'already-participated' | 'want-different'
  timestamp: string
}

// ─── Account & Parent profile ─────────────────────────────────────────────────
export type AccountRole = 'student' | 'parent' | 'organization' | 'admin'

export interface UserAccount {
  id: string
  email: string
  role: AccountRole
  displayName: string
  profiles: StudentProfile[]
  activeProfileId?: string
  createdAt: string
}

// ─── Organization & Program ───────────────────────────────────────────────────
export type EnrollmentStatus = 'accepting' | 'waitlist' | 'closed' | 'unknown'
export type ListingType = 'real' | 'sample' | 'demo'
export type Region = 'chicago' | 'champaign-urbana' | 'both'

export interface Organization {
  id: string
  name: string
  shortDescription: string
  website: string
  logoUrl?: string
  contactEmail?: string
  contactPhone?: string
  neighborhoods: string[]
  sourceUrl: string
  sourceLastChecked: string
  listingType: ListingType
  verified: boolean
  region: Region
}

export interface ProgramLocation {
  address?: string
  neighborhood: string
  city: string
  virtual: boolean
  notes?: string
}

export interface ScheduleInfo {
  days: string[]
  times: string[]
  sessionDates?: string
  durationWeeks?: number
  notes?: string
}

export interface Program {
  id: string
  organizationId: string
  name: string
  shortDescription: string
  fullDescription: string
  whatParticipantsDo: string[]
  interestsSupported: string[]
  goalsSupported: string[]
  experienceRequired?: string
  beginnerFriendly: boolean
  minAge?: number
  maxAge?: number
  gradesEligible?: string[]
  residencyRequired?: string
  locations: ProgramLocation[]
  schedule: ScheduleInfo
  cost: number | 'free' | 'varies'
  costNotes?: string
  stipendAvailable?: boolean
  stipendDetails?: string
  applicationDeadline?: string
  enrollmentStatus: EnrollmentStatus
  requiredDocuments?: string[]
  accessibilityInfo?: string
  officialApplicationUrl?: string
  officialContactUrl?: string
  whatToExpect?: string
  sourceUrl: string
  sourceLastChecked: string
  listingType: ListingType
  tags: string[]
  region: Region
}

// ─── Inquiry & Connection ──────────────────────────────────────────────────────
export type InquiryStatus =
  | 'draft'
  | 'submitted'
  | 'acknowledged'
  | 'needs-information'
  | 'referred-elsewhere'
  | 'closed'

export interface Inquiry {
  id: string
  programId: string
  organizationId: string
  studentFirstName: string
  studentAge?: number
  studentGrade?: string
  interests: string[]
  preferredSchedule: string
  question: string
  contactMethod: string
  status: InquiryStatus
  consentGiven: boolean
  sharedFields: string[]
  createdAt: string
  updatedAt: string
  referralNote?: string
}

// ─── Matching ─────────────────────────────────────────────────────────────────
export interface MatchReason {
  type: 'interest' | 'goal' | 'schedule' | 'location' | 'cost' | 'beginner' | 'experience'
  label: string
}

export interface MatchWarning {
  type: 'schedule-unconfirmed' | 'travel-unknown' | 'enrollment-unknown' | 'age-unconfirmed' | 'deadline-unknown'
  label: string
}

export interface ProgramMatch {
  program: Program
  organization: Organization
  reasons: MatchReason[]
  warnings: MatchWarning[]
  eligibilityConfirmed: boolean
}

// ─── AI Assistant ──────────────────────────────────────────────────────────────
export interface AssistantMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  programCards?: ProgramMatch[]
  timestamp: string
}

export interface AssistantSession {
  profileId: string
  messages: AssistantMessage[]
}

// ─── Search Filters ───────────────────────────────────────────────────────────
export interface SearchFilters {
  interests: string[]
  goals: string[]
  neighborhoods: string[]
  days: string[]
  times: string[]
  maxCost?: number
  freeOnly: boolean
  minAge?: number
  maxAge?: number
  enrollmentStatuses: EnrollmentStatus[]
  modality: 'in-person' | 'virtual' | 'either' | ''
  beginnerFriendly?: boolean
  listingTypes: ListingType[]
  region?: Region
  query?: string
}
