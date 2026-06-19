# Hatch — MVP Status & First-Customer Checklist

## What Hatch Is

A mobile-first web app that gives home-based micro-business owners (think: custom cake makers, lash techs, candle sellers) a set of personalized AI helpers organized by their business journey — no coding, no prompt writing, no tech setup.

Two surfaces:
- **Workshop** — in-app AI assistants the owner uses privately (captions, replies, booking drafts)
- **Deploy** — AI agents that run for their customers (landing page, booking widget, FAQ bot)

---

## ✅ Built & Working (V1 Local)

### Foundation
- [x] Vite + React + TypeScript + Tailwind frontend
- [x] Express.js proxy server (keeps API key off the browser)
- [x] Google Gemini API integration (free tier, no credit card)
- [x] localStorage persistence (no DB, no auth)
- [x] PWA manifest (installable on iPhone via Safari → Add to Home Screen)

### Onboarding & Profile
- [x] 3-step onboarding flow (first launch only)
- [x] Business Profile (name, offer, vibe, platforms, location, avoid)
- [x] Profile auto-injected into every kit's system prompt
- [x] Profile editable anytime from Profile tab

### Workshop (8 Kits, 5 Stages)
- [x] Stage 1 — Set up your presence: Landing Page Builder, Product Description Writer
- [x] Stage 2 — Get customers: Caption & Post Planner, Promo & Sale Announcer
- [x] Stage 3 — Book & intake: Booking & Intake Assistant
- [x] Stage 4 — Serve customers: Customer Reply Helper, Review Reply Helper
- [x] Stage 5 — Understand & grow: Analytics Interpreter
- [x] Per-kit intake fields (kit-specific details on top of shared profile)
- [x] Remix system (plain-English customizations per kit, persisted)
- [x] Copy button on every AI response
- [x] Personalized example prompts based on profile

### Deploy
- [x] Landing Page Kit generates real HTML
- [x] Download HTML button
- [x] Preview in new tab
- [x] Netlify Drop instructions
- [x] Coming-soon cards for Booking Agent, FAQ Bot, Promo Broadcaster

### Design
- [x] Mobile-first layout, bottom tab navigation
- [x] iOS safe-area insets (notch support)
- [x] Dark gradient hero headers
- [x] Stage-colored kit cards with progress indicators
- [x] "Suggested next" smart card on Home screen

---

## 🔴 Blocking — Must Fix Before First Customer

| # | What | Why it blocks |
|---|------|---------------|
| 1 | **No hosted version** | Right now it only runs locally (`npm run dev`). Customer can't use it. |
| 2 | **No shared API key** | Customer needs their own Gemini key OR we proxy through ours with a rate limit. |
| 3 | **PWA icons missing** | `manifest.json` references `icon-192.png` and `icon-512.png` — files don't exist yet. Breaks "Add to Home Screen". |
| 4 | **No error boundary** | An uncaught JS error crashes the whole app with a blank screen. |

---

## 🟡 Important — Ship Soon After

| # | What | Notes |
|---|------|-------|
| 5 | **Kit settings editable** | No way to update kit-specific answers after first setup except via ⚙️ |
| 6 | **Clear data / reset** | If something goes wrong, no way to reset without opening DevTools |
| 7 | **Offline handling** | No graceful message when server is unreachable |
| 8 | **Rate limit UX** | 429 from Gemini shows raw error text |

---

## 🟢 V1.5 — After First Customer Feedback

| Feature | What |
|---------|------|
| Real hosting | Vercel (frontend) + Railway (Express server) |
| Shared API key | You absorb the Gemini cost, customers just use the app |
| Booking Widget embed | `<script>` tag for customer websites — needs hosted server |
| FAQ Bot deploy | Same — needs hosting |
| More kits | Invoice writer, pricing calculator, referral program builder |
| Analytics | Real usage tracking (which kits are used, drop-off) |
| Accounts (optional) | Only if customers want to use across devices |

---

## 🏗 To Deploy for One Real Customer (Step-by-Step)

### Option A — Fastest (30 min, free)
1. Push code to GitHub ← doing this now
2. Deploy frontend to **Vercel** (connect GitHub repo, auto-deploys on push)
3. Deploy Express server to **Railway** (free tier, `node server.js`)
4. Set `GEMINI_API_KEY` as environment variable in Railway
5. Set `VITE_API_URL` to the Railway URL in Vercel env vars
6. Update `vite.config.ts` proxy to use env var in production
7. Share the Vercel URL with your customer

### Option B — Even Faster (5 min, but manual)
1. Run `npm run build`
2. Drag the `dist/` folder to **Netlify Drop** for the frontend
3. For the server: deploy to **Render** free tier
4. Not ideal long-term but proves the concept

---

## Architecture Summary

```
iPhone / Browser (PWA)
  └── React App (Vite, :5173)
        ├── localStorage (profile, kit answers, remixes)
        └── fetch /api/chat
              └── Express Proxy (:8787)
                    ├── Reads GEMINI_API_KEY from .env
                    └── POST → Google Gemini API
                              └── Returns AI response
```

---

## Business Model (When Ready)

| Tier | Price | What |
|------|-------|------|
| Free | $0 | 3 Workshop kits, 10 messages/day |
| Starter | $9/mo | All 8 kits, unlimited messages |
| Pro | $19/mo | All kits + 1 deployed agent (Booking Widget or FAQ Bot) |
| Growth | $39/mo | All kits + all deploy agents + priority support |

_API cost per customer at current usage: ~$0.10–0.30/month on Gemini free/paid tier._

---

_Last updated: 2026-06-19_
