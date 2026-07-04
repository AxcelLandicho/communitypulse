# CommunityPulse

**From voters to contributors: empowering young people to *do* local governance, not just watch it.**

CommunityPulse is a civic-literacy portal built around one journey — **Learn → Track → Propose**
— with a **Europe–Asia Exchange** woven through. A young person learns how their local government
actually works (through their own country's institutions), tracks real projects and money, then
proposes change the whole community can see and support.

## Run it

```bash
npm install
npm run dev      # → http://localhost:5173
npm run build    # production build in dist/
```

No backend, no configuration. All data — including accounts — lives in the browser
(localStorage), so the app is fully interactive offline, ideal for pitching.

**Accounts**: the public landing page leads to sign-in/registration (pick Asia or Europe — it
sets your starting Learn track). Demo admin: `admin@communitypulse.org` / `admin123`.
Presenter shortcut: append `?as=admin` to the URL to auto-sign-in the admin.

## What's inside

| Area | Functionality |
|---|---|
| **Landing / Auth** | Public marketing page; register with region; per-user everything |
| **Dashboard** | Digital-literacy gap statistics band with chart, activity ledger, quick actions, both learning tracks, your proposals/concerns, community feed |
| **Learn** | Two country tracks (Philippines / Bosnia & Herzegovina) with distinct content, quizzes, and per-track completion; sequential unlock; 50% pass gate with retake; legal **references on every lesson**; badges; printable **Civic Foundations certificate** per track |
| **Track** | Project ledger with utilization-colored budget bars and legend; project pages with evidence photos, source links, update timelines; concern reporting with visible pipeline (owners can withdraw; only the office advances status) |
| **Propose** | Five-step guided builder with worked example; public proposals with support/unsupport; "Supported by me" tab; owner deletion; adopted showcase linking to funded projects |
| **Exchange** | Social feed with sidebar filters (view/region/topic), hearts, comment threads, modal composer, cross-region prompts |
| **Glossary** | Region-filtered terminology: Philippine, Bosnian, and shared civic terms |
| **Notifications** | Navbar bell: status changes on your reports, movement on proposals you back, comments on your posts; admin sees incoming reports/proposals |
| **Admin** | Deciding-body & implementing-office role: advance/decline proposals (decline requires explanation), update project status/spending/updates, manage accounts, curriculum (add/remove lessons), moderate posts; sees all lessons unlocked as "Curriculum" |

## Folder architecture

```
src/
├── App.jsx                  # routes + auth gates
├── components/
│   ├── layout/              # AppShell (topbar, bell, user chip), icons, wordmark
│   └── ui/                  # StatusPill, StatTile, BudgetBar, Pipeline, Meter, PhotoStrip, Seal
├── context/AppState.jsx     # reducer + localStorage persistence + toasts + auth
├── data/                    # seed content: lessons (per-country variants), glossary,
│                            #   projects, concerns, proposals, exchange, channels, references
├── features/                # auth, home (Landing/Dashboard), learn (+Certificate),
│                            #   track, propose, exchange, admin
├── hooks/useCountUp.js
├── styles/                  # tokens (civic-gazette light theme), base, components
└── utils/                   # format, lessons (merge/gating), notifications
```

## Design notes

- **Civic gazette identity**: warm paper surfaces, serif display headings, hairline rules,
  seal-rosette brand mark, per-tab section colors with distinct header layouts per tab.
- **Data visualization discipline**: single-hue bars with direct labels and table fallbacks;
  status is always icon + label, never color alone; budget bars encode utilization bands with a
  visible legend.
- **Animations**: staggered page entries, count-up hero stats, marquee ticker, growing bars,
  pulsing pipeline nodes — all disabled under `prefers-reduced-motion`.
- **Print**: the certificate ships with print CSS (chrome hidden, document-only output).

## Zero-budget by design

React + Vite, free components only, static hosting. Content (lessons, glossary, references,
projects) lives in `src/data/` — localizing to a new community or adding a country track is a
data edit, not a code change.
# communitypulse
