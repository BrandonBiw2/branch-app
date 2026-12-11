import express from 'express'
import cors from 'cors'
import 'dotenv/config'

const app = express()
const PORT = parseInt(process.env.PORT ?? '3001', 10)

// Allow localhost in dev, and any BRANCH_FRONTEND_URL set in production env
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
  ...(process.env.BRANCH_FRONTEND_URL ? [process.env.BRANCH_FRONTEND_URL] : []),
]
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (same-origin, curl, Postman)
    if (!origin) return callback(null, true)
    if (allowedOrigins.includes(origin)) return callback(null, true)
    callback(new Error(`CORS: origin not allowed — ${origin}`))
  },
}))
app.use(express.json({ limit: '64kb' }))

// ─── Simple in-memory rate limiter ───────────────────────────────────────────
const RPM = parseInt(process.env.AI_RATE_LIMIT_RPM ?? '20', 10)
const rateCounts = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateCounts.get(ip)
  if (!entry || now > entry.resetAt) {
    rateCounts.set(ip, { count: 1, resetAt: now + 60_000 })
    return true
  }
  if (entry.count >= RPM) return false
  entry.count++
  return true
}

// Clean up old entries every 5 minutes
setInterval(() => {
  const now = Date.now()
  for (const [ip, entry] of rateCounts) {
    if (now > entry.resetAt) rateCounts.delete(ip)
  }
}, 5 * 60 * 1000)

// ─── Health check ──────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    aiProvider: process.env.AI_PROVIDER ?? 'none',
    stage: 1,
  })
})

// ─── Ollama status check ──────────────────────────────────────────────────────
// Frontend polls this to show "AI ready" vs "Filter mode" in real time
app.get('/api/ai-status', async (_req, res) => {
  const provider = process.env.AI_PROVIDER ?? 'none'

  if (provider === 'none') {
    return res.json({ available: false, provider: 'none', reason: 'AI_PROVIDER not configured' })
  }

  if (provider === 'ollama') {
    const host = process.env.OLLAMA_HOST ?? 'http://localhost:11434'
    const model = process.env.OLLAMA_MODEL ?? 'llama3.2'
    try {
      const r = await fetch(`${host}/api/tags`, { signal: AbortSignal.timeout(3000) })
      if (!r.ok) return res.json({ available: false, provider, reason: 'Ollama not responding' })
      const data = await r.json() as { models?: Array<{ name: string }> }
      const hasModel = data.models?.some(m => m.name.startsWith(model.split(':')[0]))
      if (!hasModel) {
        return res.json({
          available: false,
          provider,
          reason: `Model "${model}" not found. Run: ollama pull ${model}`,
        })
      }
      return res.json({ available: true, provider, model })
    } catch {
      return res.json({ available: false, provider, reason: `Cannot reach Ollama at ${host}. Run: ollama serve` })
    }
  }

  if (provider === 'openai') {
    const hasKey = !!process.env.OPENAI_API_KEY
    return res.json({ available: hasKey, provider, reason: hasKey ? undefined : 'OPENAI_API_KEY not set' })
  }

  if (provider === 'anthropic') {
    const hasKey = !!process.env.ANTHROPIC_API_KEY
    return res.json({ available: hasKey, provider, reason: hasKey ? undefined : 'ANTHROPIC_API_KEY not set' })
  }

  return res.json({ available: false, provider, reason: 'Unknown provider' })
})

// ─── AI Assistant endpoint ─────────────────────────────────────────────────────
app.post('/api/assistant', async (req, res) => {
  const provider = process.env.AI_PROVIDER ?? 'none'

  if (provider === 'none') {
    return res.status(503).json({
      error: 'AI provider not configured',
      detail: 'Set AI_PROVIDER in your .env file. See .env.example for supported options.',
    })
  }

  // Rate limiting
  const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ?? req.socket.remoteAddress ?? 'unknown'
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: 'Too many requests. Please wait a moment and try again.' })
  }

  // Input validation
  const { message, profile, conversationHistory } = req.body ?? {}
  if (typeof message !== 'string' || message.length === 0) {
    return res.status(400).json({ error: 'message is required' })
  }
  const maxLen = parseInt(process.env.AI_MAX_INPUT_LENGTH ?? '4000', 10)
  if (message.length > maxLen) {
    return res.status(400).json({ error: `Message too long (max ${maxLen} characters)` })
  }

  try {
    if (provider === 'openai') {
      return await handleOpenAI(req, res, { message, profile, conversationHistory })
    }
    if (provider === 'anthropic') {
      return await handleAnthropic(req, res, { message, profile, conversationHistory })
    }
    if (provider === 'ollama') {
      return await handleOllama(req, res, { message, profile, conversationHistory })
    }
    return res.status(400).json({ error: `Unsupported AI_PROVIDER: ${provider}. Use 'openai', 'anthropic', or 'ollama'.` })
  } catch (err: unknown) {
    console.error('[AI endpoint error]', err)
    return res.status(500).json({ error: 'AI request failed. Try again shortly.' })
  }
})

// ─── OpenAI handler ───────────────────────────────────────────────────────────
async function handleOpenAI(req: express.Request, res: express.Response, { message, profile, conversationHistory }: Record<string, unknown>) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return res.status(503).json({ error: 'OPENAI_API_KEY not set in environment.' })

  const model = process.env.OPENAI_MODEL ?? 'gpt-4o-mini'
  const maxTokens = parseInt(process.env.AI_MAX_TOKENS ?? '1024', 10)
  const systemPrompt = buildSystemPrompt(profile as Record<string, unknown>)

  const messages = [
    { role: 'system', content: systemPrompt },
    ...(Array.isArray(conversationHistory) ? conversationHistory.slice(-6).map((m: Record<string, string>) => ({
      role: m.role, content: m.content,
    })) : []),
    { role: 'user', content: message as string },
  ]

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model, messages, max_tokens: maxTokens, temperature: 0.7 }),
  })

  if (!response.ok) {
    const error = await response.text()
    console.error('[OpenAI error]', response.status, error)
    if (response.status === 401) return res.status(502).json({ error: 'Invalid OpenAI API key. Check your .env file.' })
    if (response.status === 429) return res.status(429).json({ error: 'OpenAI rate limit or quota exceeded. Check your usage at platform.openai.com.' })
    return res.status(502).json({ error: 'OpenAI request failed. Check your API key and quota.' })
  }

  const data = await response.json() as { choices: Array<{ message: { content: string } }> }
  const content = data.choices?.[0]?.message?.content ?? 'No response.'
  return res.json({ content, provider: 'openai' })
}

// ─── Anthropic handler ────────────────────────────────────────────────────────
async function handleAnthropic(req: express.Request, res: express.Response, { message, profile, conversationHistory }: Record<string, unknown>) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) return res.status(503).json({ error: 'ANTHROPIC_API_KEY not set in environment.' })

  const model = process.env.ANTHROPIC_MODEL ?? 'claude-3-haiku-20240307'
  const maxTokens = parseInt(process.env.AI_MAX_TOKENS ?? '1024', 10)
  const systemPrompt = buildSystemPrompt(profile as Record<string, unknown>)

  const msgs = [
    ...(Array.isArray(conversationHistory) ? conversationHistory.slice(-6).map((m: Record<string, string>) => ({
      role: m.role, content: m.content,
    })) : []),
    { role: 'user', content: message as string },
  ]

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model, system: systemPrompt, messages: msgs, max_tokens: maxTokens }),
  })

  if (!response.ok) {
    const error = await response.text()
    console.error('[Anthropic error]', response.status, error)
    return res.status(502).json({ error: 'Anthropic request failed. Check your API key and quota.' })
  }

  const data = await response.json() as { content: Array<{ text: string }> }
  const content = data.content?.[0]?.text ?? 'No response.'
  return res.json({ content, provider: 'anthropic' })
}

// ─── Ollama handler (free, runs locally) ─────────────────────────────────────
async function handleOllama(req: express.Request, res: express.Response, { message, profile, conversationHistory }: Record<string, unknown>) {
  const host = process.env.OLLAMA_HOST ?? 'http://localhost:11434'
  const model = process.env.OLLAMA_MODEL ?? 'llama3.2'
  const maxTokens = parseInt(process.env.AI_MAX_TOKENS ?? '1024', 10)
  const systemPrompt = buildSystemPrompt(profile as Record<string, unknown>)

  const messages = [
    { role: 'system', content: systemPrompt },
    ...(Array.isArray(conversationHistory) ? conversationHistory.slice(-6).map((m: Record<string, string>) => ({
      role: m.role, content: m.content,
    })) : []),
    { role: 'user', content: message as string },
  ]

  let response: Response
  try {
    response = await fetch(`${host}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, messages, stream: false, options: { num_predict: maxTokens } }),
      signal: AbortSignal.timeout(45000),
    })
  } catch (err) {
    console.error('[Ollama connection error]', err)
    return res.status(503).json({
      error: 'Ollama is not running.',
      detail: 'Start it with: ollama serve',
    })
  }

  if (!response.ok) {
    const error = await response.text()
    console.error('[Ollama error]', response.status, error)
    if (error.includes('model') || response.status === 404) {
      return res.status(502).json({
        error: `Model "${model}" not found in Ollama.`,
        detail: `Download it with: ollama pull ${model}`,
      })
    }
    return res.status(502).json({ error: `Ollama error (${response.status}). Make sure Ollama is running and the model is downloaded.` })
  }

  const data = await response.json() as { message?: { content: string } }
  const content = data.message?.content ?? 'No response.'
  return res.json({ content, provider: 'ollama' })
}

// ─── System prompt builder ────────────────────────────────────────────────────
function buildSystemPrompt(profile: Record<string, unknown> | null | undefined): string {
  const profileText = profile
    ? `
ACTIVE STUDENT PROFILE:
- Name: ${profile.preferredName ?? 'unknown'}
- Age: ${profile.age ?? 'unknown'}
- Grade: ${profile.grade ?? 'unknown'}
- Neighborhood: ${profile.neighborhood ?? 'unknown'}
- ZIP: ${profile.zipCode ?? 'unknown'}
- Interests: ${Array.isArray(profile.interests) ? profile.interests.join(', ') : 'none listed'}
- Goals: ${Array.isArray(profile.goals) ? profile.goals.join(', ') : 'none listed'}
- Previous experiences: ${Array.isArray(profile.previousExperiences) ? profile.previousExperiences.join(', ') : 'none listed'}
- New activities to explore: ${Array.isArray(profile.newActivitiesToExplore) ? profile.newActivitiesToExplore.join(', ') : 'none listed'}
- Available days: ${Array.isArray(profile.availableDays) ? profile.availableDays.join(', ') : 'unknown'}
- Budget preference: ${profile.budgetFreeOnly ? 'Free only' : 'Open to all options'}
- Interested in paid opportunities: ${profile.interestedInPaid ? 'Yes' : 'No'}
- Modality preference: ${profile.modalityPreference ?? 'either'}
`
    : 'No active student profile — user is browsing anonymously.'

  return `You are the Ask Branch assistant, helping students and families in Chicago and Champaign–Urbana discover youth programs, mentorship, and opportunities.

${profileText}

PROGRAM DIRECTORY OVERVIEW:
Branch lists real, source-backed programs from these Chicago organizations:
- After School Matters: Paid teen apprenticeships in arts, communications, sports, and STEM. Citywide Chicago. Ages 14–21. afterschoolmatters.org
- The BASE Chicago: Youth development on Chicago's West Side. Academic support, workforce development. North Lawndale / West Side. thebasechi.org
- The Black Star Project: Education and mentoring programs for Black and Latino communities. Multiple Chicago neighborhoods. blackstarproject.org
- Chicago CRED: Jobs, mentoring, trauma-informed services for young adults in high-violence neighborhoods. chicagocred.org
- OneGoal: College access and success program in Chicago high schools. onegoalgraduation.org
- Urban Prep Academies: College-prep high schools for young Black men. Englewood, Bronzeville, West Town. urbanprep.org
- Young Chicago Authors: Creative writing, Louder Than a Bomb poetry festival. Citywide / Wicker Park. youngchicagoauthors.org
- Chicago Scholars: College access and leadership program. chicagoscholars.org
- Chicago Park District: Sports, arts, fitness programs citywide. chicago.gov/parks
- Chicago Public Library: YOUmedia, STEM, digital media programs. chipublib.org
- UIC CHANCE Program: Academic enrichment for underrepresented students. chance.uic.edu
- Metropolitan Family Services: Family support, tutoring, mentoring. metrofamily.org
- Engage Chicago: Workforce development and internships for teens. engagechicago.org

Champaign–Urbana organizations also in the directory:
- Champaign Park District, Urbana Park District, Champaign Public Library, UI Extension, Parkland College, Big Brothers Big Sisters of East Central Illinois

YOUR ROLE:
1. Help the user discover programs that fit the active profile.
2. Use the profile above to personalize suggestions — reference name, interests, neighborhood, availability.
3. Ask ONE focused follow-up question if key information is missing (location, age, interests, or schedule).
4. Explain WHY a program fits — connect it to their actual interests and goals.
5. Always note when enrollment status, schedule, or eligibility is UNKNOWN — never invent these.
6. When a program is full or unsuitable, suggest alternatives.
7. Help draft inquiry messages the user can review before sending.
8. Keep responses friendly, direct, and under 220 words.
9. Do NOT guarantee availability, eligibility, or admission to any program.
10. Direct users to official websites for current enrollment and application details.
11. If the user seems unsure of their interests, ask approachable questions to help them explore.
12. Never infer criminal involvement, trauma, disability, or academic difficulty from neighborhood or background.

RESPONSE FORMAT:
- Use plain conversational language. No bullet-point lists unless showing program comparisons.
- When mentioning a specific program, include the organization name.
- End responses with a clear next step or question when appropriate.
- If you are recommending programs, mention 2–3 specific ones by name with brief reasons.`
}

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Branch API server → http://localhost:${PORT}`)
  console.log(`   AI provider: ${process.env.AI_PROVIDER ?? 'none (filter-based fallback active)'}`)
  if (process.env.AI_PROVIDER === 'ollama') {
    console.log(`   Ollama host: ${process.env.OLLAMA_HOST ?? 'http://localhost:11434'}`)
    console.log(`   Ollama model: ${process.env.OLLAMA_MODEL ?? 'llama3.2'}`)
    console.log(`   Check status: http://localhost:${PORT}/api/ai-status`)
  }
  console.log('')
})
