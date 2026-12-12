# UDCS Website — Workspace Memory

Last verified: **2026-12-12**

> Persistent local memory for agents. Read this before guessing about accounts, hosting, or contact-form delivery.

---

## Workspace Meta-State

| Field | Value |
| :--- | :--- |
| Local path | `C:\dev\websites\UDCS Website` |
| Active branch | `demo/industrial-reimagine` (tracks `origin/demo/industrial-reimagine`) — `/demo` launch live; merge to `master` pending |
| Architecture | Zero-hydration SSG (`vite-react-ssg` + Tailwind v4 + vanilla JS islands) |
| Domain | `https://universal-dynamic.com` |
| Quality target | 100/100/100/100 mobile Lighthouse |
| Latest ship | **2026-12-12** — indexable `/demo` industrial ops page · commit `caf3e9b` · Firebase `universal-dynamic-website` · IndexNow 200 |

---

## Account Ownership (UDCS Business — Do Not Guess)

Per `dual_account_orchestrator`: this repo is **business context only**. Never deploy or commit under personal Gmail.

### Git / GitHub

| Check | Canonical value |
| :--- | :--- |
| Remote | `https://github.com/Michaelh-UDCS/udcs-website.git` |
| GitHub owner | `Michaelh-UDCS` (public repo `udcs-website`) |
| Expected `gh` active account | `Michaelh-UDCS` |
| Commit / local git email | `michael@universal-dynamic.com` |
| Commit name | `Michael Huerta` |

**Not for this repo:** `michaelhuerta16-eng`, `michaelhuerta16@gmail.com`, `jeanniemaree`.

### Firebase / Hosting

| Check | Canonical value |
| :--- | :--- |
| Firebase login (UDCS) | `michael@universal-dynamic.com` |
| Project ID | `universal-dynamic-website` |
| Project number | `879702190148` |
| Hosting site ID | `universal-dynamic-website` |
| Console | https://console.firebase.google.com/project/universal-dynamic-website/overview |
| Default subdomain | https://universal-dynamic-website.web.app |
| Secondary subdomain | https://universal-dynamic-website.firebaseapp.com |

**Verified 2026-08-29:** `universal-dynamic.com` and `universal-dynamic-website.web.app` served identical content fingerprint (same `Last-Modified`).

### Pre-deploy identity checklist

```powershell
git config --local user.email          # must be michael@universal-dynamic.com
gh auth status                         # active: Michaelh-UDCS
npx firebase login:list                # active: michael@universal-dynamic.com
npx firebase use                       # universal-dynamic-website
```

If Firebase credentials expire: `firebase login:use michael@universal-dynamic.com` then `firebase login --reauth`.

### CI deploy

- Workflow: `.github/workflows/firebase-deploy.yml` (triggers on push to **`master`**)
- Needs GitHub secret **`FIREBASE_SERVICE_ACCOUNT`** on `Michaelh-UDCS/udcs-website` (UDCS business account) — create before first CI deploy will succeed

---

## Contact Form / Email Notifications

| Field | Value |
| :--- | :--- |
| Provider | FormSubmit.co |
| Endpoint | `https://formsubmit.co/michael@universal-dynamic.com` |
| Source | `src/components/Contact.tsx` |
| Success redirect | `https://universal-dynamic.com/thank-you` (`_next`) |
| Subject | `New Universal Dynamic Client Inquiry` |
| Captcha | Disabled (`_captcha=false`) + honeypot `_honey` |
| CSP | `form-action` allows `https://formsubmit.co` (see `firebase.json`) |
| Privacy disclosure | `PrivacyPolicyPage.tsx` discloses FormSubmit + **GA4** (updated 2026-09-23) |

### Delivery verification (2026-08-29)

- AJAX POST to `https://formsubmit.co/ajax/michael@universal-dynamic.com` returned:
  `{"success":"true","message":"The form was submitted successfully."}`
- That response means the FormSubmit address is **activated** (not stuck on first-time confirmation).
- Test subject sent: **UDCS Form Audit Test - FormSubmit Verification**
- Human confirmation of inbox receipt still recommended (check Inbox + Spam for `michael@universal-dynamic.com`).

### [LEARN] FormSubmit testing on Windows

- Do **not** pass JSON with em dashes / unescaped spaces via PowerShell inline `curl` args — the shell splits the payload.
- Write a UTF-8 JSON file and POST with `curl.exe --data-binary "@payload.json"`.

---

## Stale / Hazardous Leftovers (Known)

| Item | Risk | Action |
| :--- | :--- | :--- |
| ~~`.firebaserc` `launch` alias~~ | ~~Wrong project~~ | **Done 2026-08-29** — alias removed; only `default: universal-dynamic-website` |
| ~~`DEPLOY-FIX.md`~~ | ~~Misdirect deploys~~ | **Done 2026-08-29** — ARCHIVED banner; do not follow old gen-lang-client steps |
| `FamilyWorshipPage` links | Points at `gen-lang-client-0036096964.web.app` | Separate app host; not main-site hosting |

Other logged-in Firebase CLIs on this machine (do not use for this repo): `michaelhuerta16@gmail.com`, `mike@thebarbershopbymike.com`.

---

## DNS / Mail (Namecheap — from `udcs_website` skill)

- A `@` → Firebase `199.36.158.100` + `199.36.158.67`
- CNAME `www` → `universal-dynamic-website.web.app.`
- Google Workspace MX + SPF/DKIM/DMARC for `michael@universal-dynamic.com`

---

## Active TODO Queue (from 2026-08-29 upgraded global-skills audit)

**Scorecard (2026-10-24 Gate 100 Verification & Audit PASS):** Lab indexables **100/100/100/100** across all 8 indexed routes (all Perf, A11y, BP, SEO = 100; /thank-you & /404 = 100/100/100 with SEO 63 on intentional noindex per `lighthouse-100-verified.json`). Full `npm run build` static generation clean with zero errors, 100% FAQ schema parity, and 100% JS-disabled verification pass.
**Scorecard (2026-08-29 Gate 100 live PASS):** Live HEAD **`0548af8`**. Lab indexables **100/100/100/100**. Live PSI mobile **100/100/100/100** + Agentic **3/3** ([aysk35poz7](https://pagespeed.web.dev/analysis/https-universal-dynamic-com/aysk35poz7?form_factor=mobile)). Canvas: `canvases/udcs-premium-scorecard.canvas.tsx`. Handoff: `MISSION_CONTROL.md`.  
**Scorecard (2026-09-23 audit ship PASS):** Live LM `2026-09-23 11:30:51 GMT` · commits `0c533ee` + `a444104` · Firebase `universal-dynamic-website`. Live LH mobile+desktop **100×4**; Agentic **100**; HTML `Cache-Control: no-cache` under cleanUrls. Details: `MISSION_CONTROL.md`.
**Scorecard (2026-09-22 Sprint 5 Gate 100 PASS):** Live LM `2026-09-23 03:12:11 GMT` · Firebase `universal-dynamic-website`. PSI mobile+desktop **100×4** + Agentic **3/3** ([xpeuc0x136](https://pagespeed.web.dev/analysis/https-universal-dynamic-com/xpeuc0x136)); first desktop run `pxc8jjoxck` Perf **97** (TBT 140ms) cleared on retry. GSC URL Inspection **PENDING HUMAN**. Details: `MISSION_CONTROL.md` + `docs/GATE100_BROWSER_SESSION_2026-08-29.md`.
**Perf + a11y ship:** 2-font budget, async `#app-css`, deferred `/fonts.css`, hero critical CSS, `content-visibility` below-fold; **`0548af8`** cream form text in critical CSS + native nav label (closed live A11y 97 + agentic tree fail).

### P0 — Visibility / ops (human)

- [x] **GSC:** 7 indexed / 1 not indexed (Page with redirect); homepage URL Inspection = on Google; sitemap Success (6 pages, last read Sep 2). Perf 3mo (2026-09-05): **1 click / 74 impressions** · CTR 1.4% · avg pos 52.8. GA4 associated in GSC Settings.
- [x] **GBP:** Universal Dynamic Consulting Services LLC is **VERIFIED & FULLY EXPANDED** (Updated Oct 24, 2026). Blue verified badge active; Primary category: Business management consultant; Secondary categories added: Website designer, Internet marketing service; Service areas expanded to 20-city cap (Lake Jackson, Clute, Freeport, Richwood, Angleton, Brazoria, West Columbia, Sweeny, Surfside Beach, Danbury, Alvin, Manvel, Pearland, Friendswood, League City, Webster, Texas City, Bay City, Sugar Land, Missouri City); Social profiles linked: LinkedIn & X (Twitter); Phone & Website connected.
- [ ] Confirm FormSubmit test email arrived in `michael@universal-dynamic.com` (Inbox + Spam)
- [ ] Create GitHub secret **`FIREBASE_SERVICE_ACCOUNT`** on Michaelh-UDCS (CI needs it); `gh auth refresh -s workflow` as needed
- [x] **Deploy** Gate 100 + premium sprint + a11y fix to `universal-dynamic-website` (through **`0548af8`**)
- [x] Lab: all indexables **100/100/100/100** (SEO 63 on noindex OK)
- [x] **A11y / Agentic fixes shipped** in `0548af8` (cream form text before async CSS; native nav `<label>` + `sr-only`)
- [x] **Live PSI VERIFIED** — mobile 100/100/100/100 + Agentic 3/3 (`aysk35poz7`)
- [ ] Field CWV mobile — waiting on CrUX traffic (do not invent field 100)

### P1 — Skill-gap hardening — DONE (2026-08-29)

- [x] Remove stale `.firebaserc` `launch` alias
- [x] Archive `DEPLOY-FIX.md`
- [x] `.github/workflows/firebase-deploy.yml` on `master`
- [x] `public/llms.txt` + `llms-full.txt`
- [x] Multi-AI `robots.txt`
- [x] `manifest.json` + head link / theme-color / apple-touch
- [x] Real brand icons (`favicon.ico` ~811 B, `apple-touch-icon.png` 180×180 ~2.6 KB)
- [x] Protocol Zero `CLAUDE.md` + `src/config/siteConfig.ts`
- [x] BreadcrumbNav + BreadcrumbList JSON-LD on secondary routes
- [x] Skip-to-content + ScrollToTop; Footer Client Portal removed
- [x] Homepage meta description trimmed (149 chars)
- [x] Placeholder Maps/Apple `sameAs` removed (social only until listings claimed)
- [x] Privacy policy discloses search vs training crawler policy
- [x] Privacy policy discloses GA4 + analytics cookies (2026-09-23 — was contradictory vs live island)

### P2 — Polish / off-page (open)

- [x] **GA4 configured with real Measurement ID**: `G-DNXEY3KTKZ` (Web Stream ID `15675001369`, Property `546753220`); 14-month data retention saved; Google Signals ON; 3 Key Events starred (`generate_lead`, `contact_call`, `contact_email`); deferred zero-hydration island injected (`src/islands/analytics.ts`); CSP updated in `firebase.json` for `googletagmanager.com` & `google-analytics.com`
- [x] **GA4 Product Links: Search Console linked**: Domain property `universal-dynamic.com` linked to Web Stream `15675001369` (`LINK CREATED` Sep 2, 2026 by `michael@universal-dynamic.com`)
- [x] **GA4 Product Links: Firebase linked**: Connected to project `universal-dynamic-website`
- [x] **GBP sameAs added**: Google Maps CID `https://www.google.com/maps?cid=105280992748935528` (2026-09-11; 20 cities, 3 categories, SAB address hidden, LinkedIn + X connected)
- [x] **Bing Places claimed & synced**: Linked to Google Business Profile via 1-click import; weekly auto-sync enabled; 20 cities saturated; address hidden; LinkedIn + X profiles linked (`bizid=5f68fa22-7fda-4f1a-ac6a-549467afef2e`, In review Oct 24, 2026)
- [x] **Bing Webmaster Tools verified & sitemap processing**: 1-click GSC import completed; `https://universal-dynamic.com/sitemap.xml` submitted and processing; IndexNow active and pinged (Oct 24, 2026)
- [x] **Apple Business Connect brand verified**: Brand Profile `Universal Dynamic Consulting Services (US)` VERIFIED on Apple Business (Org `873181909138`); Apple Branded Mail ready; Siri/Applebot schema fallback live (Oct 24, 2026)
- [x] **Dun & Bradstreet (D&B)**: D-U-N-S # **`13-750-4880`** (`137504880`) active on file for `Universal Dynamic Consulting Services LLC`
- [ ] Local Chamber of Commerce membership: Brazosport Area Chamber of Commerce (`brazosport.org`) high-authority `.org` local backlink
- [ ] Optional FormSubmit captcha / `_cc` backup notify

---

## NAP Canonical (must stay identical everywhere)

- Legal name: `Universal Dynamic Consulting Services LLC`
- Brand: `Universal Dynamic`
- D-U-N-S Number: `13-750-4880` (`137504880`)
- Location: `Lake Jackson, TX 77566`
- Phone: `(979) 417-6489` / `+19794176489`
- Email: `michael@universal-dynamic.com`
- Site: `https://universal-dynamic.com`

Off-page checklist: `SEO_CLIENT_CHECKLIST.md` (GBP, Apple Business Connect, Bing Places, Nextdoor, Foursquare).

---

## Logged Insights

- [LEARN]: Production consulting site hosting is **only** project `universal-dynamic-website` under Workspace `michael@universal-dynamic.com` — not personal Gmail Firebase projects.
- [LEARN]: FormSubmit for this site is activated and API-successful as of 2026-08-29; inbox receipt still needs human eyeball confirmation.
- [LEARN]: Git identity for this workspace is locked to `Michaelh-UDCS` + `michael@universal-dynamic.com`.
- [LEARN]: 2026-08-29 — `.firebaserc` launch alias removed; `DEPLOY-FIX.md` archived; CI workflow targets `master` + secret `FIREBASE_SERVICE_ACCOUNT`.
- [LEARN]: Gate 100 homepage cliff was LCP ~1.9s from ~86KB WOFF2 on the critical path + ~90KB HTML style/layout — not missing h1 font-size in critical CSS. Fix: defer `/fonts.css` until `load`, keep size-adjusted fallbacks + hero shell critical, `content-visibility` below-fold. With late load use `font-display: swap` (optional never applies brand).
- [LEARN]: Never commit `formsubmit-*` probe files; they are gitignored.
- [LEARN]: Freshness SoT is `siteConfig.publishedAt` / `updatedAt` (ISO YYYY-MM-DD). Mirror in `index.html` body JSON-LD; sitemap `lastmod` parses `updatedAt` from siteConfig. publishedAt=2026-08-05 (git initial commit); bump `updatedAt` on meaningful content/schema ships.
- [LEARN]: 2026-08-29 — Live A11y 97 was cream form text missing from critical CSS before async `#app-css`; Agentic 2/3 was nav toggle `role="button"` vs native `<label>`. Fixed in `0548af8`. Confirmed live PSI `aysk35poz7` = 100/100/100/100 + Agentic 3/3.
- [LEARN]: Do not commit `psi-live.json` or unsolicited `.github/` edits unless asked; local PSI dumps may be quota errors only.
- [LEARN]: PSI Critical Request Chain red = longest path (not a fail). 655 ms HTML→fonts.css→Cormorant is OK while Perf stays 100; do not re-inline fonts/CSS.
- [LEARN]: GSC Performance 3-month Web can show 0 clicks / 58 impressions while Overview cards lag; prefer the Performance report for traffic truth.
- [LEARN]: Gate 100 browser SOP is global skill `gate100_browser_scorecard` (Antigravity Pair A + Cursor personal junction `~/.cursor/skills/gate100_browser_scorecard` + project `.cursor/rules/gate100-browser-scorecard.mdc`). UDCS session log: `docs/GATE100_BROWSER_SESSION_2026-08-29.md`. Agents open GSC side panel already-authenticated as Workspace biz email — never invent passwords; hard-stop on wrong property.
- [LEARN]: GSC URL Inspection in Cursor browser: use `browser_fill` + Search click; plain `browser_type` often fails to commit the inspect URL.
- [LEARN]: 2026-09-22 — Footer copyright SoT is `siteConfig.copyrightYear` + legal `businessName` (not `new Date()` / tagline). Live PSI after deploy can cold-run Perf ~88; warm homepage then retest — confirmed `uqqxwb6og8` = 100×4 + Agentic 3/3. Footer copyright changes do not need GSC Request indexing.
- [LEARN]: 2026-09-22 Sprint 5 — After ship, wait for live HTML markers (Show breakdown / how-it-works / case-studies h2s) before PSI; first desktop PSI can land Perf 97 on TBT ~140ms then clear to 100 on retry (`pxc8jjoxck` → `xpeuc0x136`). GSC in agent browser may bounce to marketing `/about` if biz session missing → PENDING HUMAN.
- [LEARN]: 2026-10-24 — GA4 analytics island (`src/islands/analytics.ts`) hardened with early dataLayer stub + early `window.gtag` queueing, engagement click tracking for `tel:` (`contact_call`) and `mailto:` (`contact_email`), delayed scroll listener (1.5s) to prevent lab audit interference, and 5s fallback timer. `ThankYouPage.tsx` fires GA4 `generate_lead` conversion ($250 USD value). `siteConfig.ts` serviceAreas expanded across Brazoria County / Greater Houston with freshness updated to `2026-10-24`.
