# Coding with Bugs — TODO & Review Log

> A Medium × Stack Overflow style community for developers.
> **Current milestone:** Home page only, bluish-white theme.
> **Repository:** https://github.com/sarveshkamdi7-collab/codingwithbugs
> **Live demo:** https://codingwithbugs.vercel.app
> **Last updated:** 2026-12-14

---

## 1. Project snapshot

- **Stack today:** static HTML + CSS + vanilla JavaScript (no build step, no backend).
- **Deployment:** Vercel production — https://codingwithbugs.vercel.app
- **Entry point:** `index.html` (open directly in a browser or serve the folder).
- **Theme:** bluish-white — soft blue background, white cards, blue primary, teal accents.
- **All content is demo data** defined in `script.js`; nothing is persisted.

---

## 2. What is done

### Foundation
- [x] Project scaffolded: `index.html`, `styles.css`, `script.js`, `favicon.svg`.
- [x] Branded **Coding with Bugs** (renamed from CodeTalks to avoid the existing
      CodeTalks site) and published to GitHub as `codingwithbugs`.
- [x] Design tokens (colors, typography, radii, shadows) in one `:root` block.
- [x] Responsive font stack (Inter / Plus Jakarta Sans) with system fallbacks.

### Header
- [x] Sticky, blurred header with brand mark and wordmark.
- [x] Primary nav (Home, Questions, Tags, Writers) with active state.
- [x] Compact search field (desktop) synced with the hero search.
- [x] "Ask a question" and "Write" CTAs, avatar button.
- [x] Mobile hamburger menu with open/close states and Escape-to-close.

### Hero
- [x] Blue gradient background, soft blobs, dot-grid texture.
- [x] Badge, headline with gradient keyword, supporting copy.
- [x] Large search form with keyboard submit and smooth scroll to feed.
- [x] Popular tag chips.
- [x] Community stats (developers / answers / stories).

### Feed
- [x] Tabs: For you, Trending, Latest, Questions.
- [x] Story cards: author avatar, date, read time, title, excerpt, tags,
      clap / comment / save actions, gradient cover art.
- [x] Question cards: vote and answer counters, accepted badge, views,
      relative time, tags.
- [x] Sort logic for Trending (score) and Latest (recency).
- [x] Live client-side search across titles, excerpts, authors, and tags.
- [x] Empty state with clear-search action.
- [x] Dynamic result counter.

### Sidebar
- [x] Trending questions (sorted by votes, answer/accepted indicators).
- [x] Top writers with follow buttons.
- [x] Explore tags cloud.

### Interactions
- [x] Clap (increments count, toggles state, pop animation).
- [x] Bookmark (toggles saved state and label).
- [x] Follow / Following toggle.
- [x] Tag click → filters feed and scrolls to results.
- [x] Sidebar "View all" and nav shortcuts switch to the Questions tab.
- [x] State (claps, saves, follows) survives tab switches and re-renders.

### Quality
- [x] Responsive layout: desktop, tablet (sidebar drops below), mobile.
- [x] Mobile card layout reorders cover above content.
- [x] Accessibility basics: skip link, landmarks, `aria-selected`,
      `aria-pressed`, `aria-expanded`, labeled icon buttons, focus-visible rings.
- [x] Reduced-motion support and subtle entrance animations.
- [x] Footer with product / community / resources columns and legal links.
- [x] Verified JavaScript syntax (`node --check`) and rendered desktop + mobile
      screenshots in headless Chrome. No horizontal overflow at 390 px.
- [x] Deployed the home page to Vercel: https://codingwithbugs.vercel.app
- [x] GitHub presence: README with emoji-rich sections and badges, repository
      description, social-preview banner in `docs/og-banner.png`, and desktop /
      mobile preview screenshots in `docs/`.
- [x] Open Graph and Twitter card metadata on the home page, using the hosted
      `docs/og-banner.png` image.

---

## 3. Review first — decisions needed

| # | Decision | Options / recommendation |
|---|----------|--------------------------|
| 1 | Product emphasis | Reading-first (Medium) · Q&A-first (Stack Overflow) · balanced hybrid **(current)** |
| 2 | Branding | **Decided:** Coding with Bugs (renamed from CodeTalks to avoid a name clash). Blue palette stays unless reviewed otherwise. |
| 3 | Next milestone | Detail pages · real backend · auth **(pick one)** — deploy is done |
| 4 | Tech direction | Stay static for now · Next.js + TypeScript + Postgres/Supabase **(recommended for Phase 2)** |
| 5 | Demo data | Good enough for the portfolio · replace with real seed content |
| 6 | Dark mode | Not included (requested bluish white only) — add later or never? |

> Review note: edit this section after review — tick a choice or replace the
> table with a short paragraph of decisions.

---

## 4. What is needed next

### Phase 1 — Make it navigable (highest priority)
- [ ] Article detail page (cover, body, author card, claps, comments, related).
- [ ] Question detail page (answers, votes, accepted answer, add-answer form).
- [ ] Author / profile page (bio, stories, questions, follow).
- [ ] Tag results page.
- [ ] Replace placeholder `href="#"` links with real routes.
- [ ] Add a 404 page.

### Phase 2 — Real data
- [ ] Choose and set up the stack (recommend Next.js + TypeScript).
- [ ] Database schema: users, articles, questions, answers, comments,
      votes, tags, article_tags, bookmarks, follows.
- [ ] Seed script with realistic demo content.
- [ ] Server-side search with pagination (replace in-memory filtering).
- [ ] Persist claps, bookmarks, and follows per user.
- [ ] Rate limiting and input validation on write endpoints.

### Phase 3 — Accounts & writing
- [ ] Authentication (GitHub OAuth recommended for this audience).
- [ ] Markdown editor with live preview for stories and questions.
- [ ] Drafts, publish, edit, and delete flows.
- [ ] Threaded comments and basic notifications.
- [ ] Reputation points, badges, and accepted-answer rules.
- [ ] Report / moderation tools and community guidelines flow.

### Phase 4 — Quality & launch
- [ ] Loading, error, and toast states.
- [ ] Component and end-to-end tests (Playwright recommended).
- [ ] Lighthouse and axe accessibility audit; fix findings.
- [ ] SEO: per-page metadata, sitemap, and RSS feed (home-page Open Graph is done).
- [ ] Analytics and error monitoring.
- [ ] CI (lint, typecheck, test) via GitHub Actions.

---

## 5. Known limitations (by design, for now)

- Only the **home page** is deployed; detail routes do not exist yet.
- Data lives in `script.js`; a refresh resets claps, bookmarks, and follows.
- No routing, backend, database, or authentication.
- Search only filters the six demo stories / six demo questions.
- Nav and card links are placeholders (`href="#"`).
- Profile avatar button and write/ask actions are non-functional.
- No image uploads; avatars are generated initials.
- Google Fonts require network; fallback fonts are used offline.

---

## 6. How to run

```powershell
# Option A — just open it
start index.html

# Option B — local server (recommended)
npx serve .
```

Then visit the printed local URL.

---

## 7. File map

| File | Purpose |
|------|---------|
| `index.html` | Page structure: header, hero, feed, sidebar, footer. |
| `styles.css` | Bluish-white design system, layout, responsive rules, animations. |
| `script.js` | Demo data, card templates, tabs, search, and interactions. |
| `favicon.svg` | Brand icon. |
| `TODO.md` | This review and roadmap document. |

---

## 8. Reviewer checklist

- [ ] Brand name and palette approved.
- [ ] Home page content order approved (hero → feed → sidebar).
- [ ] Demo stories and questions approved or replaced.
- [ ] Next milestone chosen from Section 3.
- [ ] Phase list reordered / re-scoped to match chosen milestone.
- [ ] Owner assigned for Phase 1 and target date added.
