# TODO — Case study visual proof (Michael)

**Rule:** Only real client work and **permitted** client info. Never invent metrics, star ratings, review quotes, Maps pack ranks, or Lighthouse scores for clients. If an asset is not available yet, leave the slot empty — do not ship placeholders that look like production proof.

**Why:** Design review (2026-12-07): case studies sell process, not design/SEO outcomes. Homepage flagship is claim chips + quote, not live UI.

---

## Permissions checklist (do first)

- [x] Confirm each client allows a **desktop + mobile screenshot** of the public homepage (and optionally one inner page). — Michael 2026-12-07: own work; naming + screenshots OK.
- [x] Confirm whether prior retainer figures already published (`$400+/mo`, `$500+/mo`) remain OK to show. — kept as previously published factual history.
- [x] Confirm quote attribution wording for Iron Prairie / Barbershop / Max Press (keep factual; no fabricated testimonials). — existing process quotes retained; no invented reviews.
- [ ] Confirm founder headshot for About (optional but high trust) — optimized AVIF/WebP, explicit width/height.

---

## Assets to capture

### Iron Prairie Fabrication Group LLC — `https://ironprairiefabrication.com/`

- [x] Desktop hero / catalog ATF (1440×900 crop) → `public/case-studies/iron-prairie-desktop.{webp,avif}`
- [x] Mobile ATF (375×812 crop) → `public/case-studies/iron-prairie-mobile.{webp,avif}`
- [ ] Optional: parts catalog + checkout UI (no PII)
- [ ] Optional **real** measured outcomes only if documented: e.g. actual Lighthouse lab scores you ran, real lead/order counts Michael is willing to publish — otherwise omit

### The Barbershop by Mike — `https://www.thebarbershopbymike.com/`

- [x] Desktop ATF → `public/case-studies/barbershop-desktop.{webp,avif}`
- [x] Mobile ATF (booking CTA visible if public) → `public/case-studies/barbershop-mobile.{webp,avif}`
- [ ] Optional: booking / product catalog crop
- [ ] Optional real local SEO proof only if true and permitted (e.g. GBP screenshot with review count — never invent)

### Max Press Foundation Repair LLC — `https://www.maxpressfoundationrepair.com/`

- [x] Desktop ATF → `public/case-studies/max-press-desktop.{webp,avif}`
- [x] Mobile ATF → `public/case-studies/max-press-mobile.{webp,avif}`

### Legacy Notary Public — `https://legacynotarypublic.com/`

- [x] Desktop ATF → `public/case-studies/legacy-notary-desktop.{webp,avif}`
- [x] Mobile ATF → `public/case-studies/legacy-notary-mobile.{webp,avif}`
- [x] Calculator crop → `public/case-studies/legacy-notary-calculator.{webp,avif}`
- [x] Verbatim Jeannie Hernandez Google review (UDCS GBP) with attribution — UI only, no Review schema
- [ ] Optional: warning-signs / city route page crop
- [ ] Optional: Maps listing screenshot **only** if listings are live and client OK

### About / trust

- [ ] Founder photo (Michael) for About — no stock imagery
- [x] Optional homepage proof row using **live** client thumbnails once screenshots exist — homepage `#case-study` shows all three + Max Press on Lake Jackson proof

---

## Repo placement (when assets are ready)

Suggested paths (create in a follow-up PR; do not invent files now):

```
public/case-studies/iron-prairie-desktop.webp
public/case-studies/iron-prairie-mobile.webp
public/case-studies/barbershop-desktop.webp
public/case-studies/barbershop-mobile.webp
public/case-studies/max-press-desktop.webp
public/case-studies/max-press-mobile.webp
public/about/michael-huerta.webp
```

Wire into `src/components/CaseStudy.tsx`, `src/components/case-studies/StudyLayout.tsx`, and `src/pages/AboutPage.tsx` with explicit `width`/`height`, `loading="lazy"` below the fold, and honest captions (client + URL). Homepage `#case-study` should lead with visual + one real outcome line — not only `$0 / Month`.

---

## Explicitly out of scope until true

- Fake AggregateRating / Review schema
- Invented “#1 Lake Jackson” / pack-rank claims
- Stock “happy customer” photography
- AI-generated fake UI mockups presented as live client sites
