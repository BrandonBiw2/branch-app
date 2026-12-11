# Branch — Chicago & Champaign–Urbana Youth Opportunities

A personalized opportunity and mentorship platform for Chicago youth.

Built by Brandon Williams-Orr (North Lawndale → UIUC Engineering).

---

## ⚙️ Setup (Windows — beginner-friendly)

### Step 1: Install Node.js

1. Go to **https://nodejs.org**
2. Click the **"LTS"** (recommended) download button
3. Run the installer and click through — keep all defaults
4. Open a new **PowerShell** or **Command Prompt** window and verify:
   ```
   node --version
   npm --version
   ```
   Both should print version numbers (e.g., `v20.x.x` and `10.x.x`).

---

### Step 2: Install dependencies

Open PowerShell, navigate to this folder, and run:

```powershell
cd "C:\Users\brand\OneDrive\Desktop\Skillsbuild"
npm install
```

This will download all packages. It takes about 1–2 minutes the first time.

---

### Step 3: Create your environment file

Copy `.env.example` to `.env`:

```powershell
Copy-Item .env.example .env
```

The default `.env` has `AI_PROVIDER=none`, which is correct for Stage 1. The app runs fine without an AI key.

---

### Step 4: Start the app

```powershell
npm run dev
```

You'll see output like:
```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:5173/
```

Open **http://localhost:5173** in your browser.

---

## 🚀 What's included (Stage 1)

| Feature | Status |
|---------|--------|
| Personalized onboarding (10 steps) | ✅ |
| Editable student profiles | ✅ |
| Parent/multi-child profile switching | ✅ |
| Program directory (real + sample) | ✅ |
| Personalized recommendations with reasons | ✅ |
| Eligibility filters (age, cost, schedule, etc.) | ✅ |
| Program detail pages | ✅ |
| Save programs | ✅ |
| Feedback on programs (too far, wrong schedule, etc.) | ✅ |
| Alternatives for full/unavailable programs | ✅ |
| Inquiry composer with consent preview | ✅ |
| "Ask Branch" AI assistant (filter mode) | ✅ |
| About page (Brandon's story) | ✅ |
| Demo mode (fictional student Alex) | ✅ |
| Mobile-responsive navigation | ✅ |

---

## 🤖 AI Assistant Setup (Optional — Stage 2)

The assistant runs in **filter mode** until you configure a provider. It still works — it just uses database queries instead of a language model.

To add a real AI:

1. Edit your `.env` file
2. Set `AI_PROVIDER=openai` or `AI_PROVIDER=anthropic`
3. Add the API key: `OPENAI_API_KEY=sk-...` or `ANTHROPIC_API_KEY=sk-ant-...`
4. Restart the dev server

**Provider setup:**
- **OpenAI**: Create an account at https://platform.openai.com → API keys → Create new key. Requires billing setup.
- **Anthropic Claude**: Create an account at https://console.anthropic.com → API keys. Requires billing setup.

> Neither your ChatGPT Plus nor IBM Bob Pro subscription provides API access for this application. The API and consumer products are separate. You need a developer API key with pay-as-you-go billing.

---

## 📋 Stage 2 (Coming next)

- Authenticated accounts (email + password)
- Persistent profiles synced across devices
- Real AI integration (OpenAI or Anthropic)
- Organization workspace (authenticated staff portal)
- Actual inquiry delivery (email or in-app messaging)
- Real program data updates by organizations

## 📋 Stage 3 (Planned)

- Referral tracking
- Accessibility improvements
- Deployment (Vercel / Railway)
- Full demo polish

---

## 📂 Project structure

```
src/
  types/        — TypeScript types for all data
  data/         — Chicago organization and program directory
  lib/          — Matching engine, profile summary generator
  store/        — Zustand state (profiles, saved, sessions)
  components/   — Shared UI components (cards, navigation, chips)
  pages/        — All screens (Home, Explore, Profile, etc.)
  styles/       — Global CSS (navy/orange/white design system)
server/
  index.ts      — Express API server (AI endpoint)
```

---

## 📌 Real organizations listed

| Organization | Official site | Status |
|---|---|---|
| The Black Star Project | https://www.blackstarproject.org/ | Listed — not a platform partner |
| The BASE Chicago | https://www.thebasechi.org/ | Listed — not a platform partner |
| After School Matters | https://afterschoolmatters.org/ | Listed — not a platform partner |

Program details reflect publicly available information only. Always verify enrollment, schedules, and eligibility at the official website.

Sample and demo listings are clearly labeled and fictional.

---

## 🔒 Data & privacy notes

- **Stage 1**: All profile data is stored in browser localStorage on your device only.
- **Stage 2**: Authenticated accounts and server-side storage will be introduced with appropriate controls.
- Inquiry drafts are saved locally — not sent — until Stage 2 configures a backend.
- API keys must never be placed in frontend code or browser storage. They live in `.env` only.
