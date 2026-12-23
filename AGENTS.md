# AGENTS.md — God's Palace Evangelical Ministry Worldwide website

Instructions for any AI tool or developer working on this repository
(Google AI Studio / Gemini, fideai, or any other assistant). Read this
file before making changes.

## Source of truth — read this first

- **GitHub `main` is the single source of truth** for this website:
  `fidetvonline-gif/God-s-Palace-Evangelical-Ministry-Worldwide`.
  The live site https://godspalaceevangelicalministryworldwide.org/
  deploys automatically from `main` (Vercel).
- **Always start from the latest GitHub `main`.** Before editing in
  Google AI Studio or anywhere else, sync/pull/import the current
  GitHub `main` first. An older AI Studio copy of this project is
  stale and must not be used as the base.
- **Never force-push, and never replace the whole project** from an
  AI Studio (or any other) copy. Every update must land as a new
  commit on top of the current `main`, containing only the files the
  update actually changes.
- If your local/AI Studio copy differs from GitHub `main`, **GitHub
  wins**. Re-apply your intended change on top of the latest `main`
  instead of overwriting `main` with your copy. If a push is rejected
  because `main` moved, pull and re-apply — do not force it.
- Make **small, targeted changes**. Do not regenerate the whole site,
  rename/restructure files, or rewrite pages that the request did not
  ask about.

## Current state (as of 24 December 2026) — do not undo

These were deliberate decisions by the site owner. Do not revert them
while making other updates:

- **Activities page/section is REMOVED.** There is no
  `src/pages/ActivitiesPage.tsx`, no `/activities` route, no
  "Activities & Calendar" nav/footer link, and no "Weekly Activities &
  Programmes" homepage section. Do not re-add them. (Services and
  Ministries pages remain.)
- **Charity has its own page at `/charity`**
  (`src/pages/CharityPage.tsx`), with the full charity content, an
  embedded YouTube charity video (video id `FQecp4P3raY`, embedded
  from `https://www.youtube.com/embed/FQecp4P3raY`), and a photo
  gallery. Charity is linked from the nav, footer, and a homepage
  teaser card that links to `/charity`. Keep the video embed and
  gallery working.
- **Leadership page includes named leaders with photos**, after the
  Founder & General Overseer Rev. Dr. Anthony Agbonmwanre
  Omorogieva:
  - Rev. (Mrs) Evangelistal Omorogieva (Mummy G.O) — Church
    Administrator
  - Pst. Samuel Kenneth Bako — Assistant Church Admin
  - Pst. Monarch Oghenemehga Gbakeji — Second Assistant Church
    Admin / Youth Pastor

  Their photos live in `src/assets/images/leadership_*.jpg`. Do not
  remove these people or their photos.
- **The homepage is intro-style, not crowded.** It has the hero,
  service schedule, a short welcome, and teaser cards that link to
  their own pages (Ministries, Charity, Videos, Visit/Contact). Full
  content lives on its own page. Do not move full sections back onto
  the homepage or re-crowd it.
- **Download page is preserved**: `/download`
  (`src/pages/DownloadPage.tsx`) and the footer Download link serve
  the church Android app. Do not remove them.
- **`public/robots.txt` and `public/sitemap.xml` exist** (sitemap
  lists the site routes including `/charity`). If you add or remove a
  route, update the sitemap to match.

## Working rules

- Site content (names, roles, service times, charity text, photos)
  comes from the owner. Do not invent biographies, names, dates, or
  statistics. Keep name spellings exactly as the owner gives them.
- Images referenced as `/src/assets/images/...` are intentional: the
  Vite config copies `src/assets` into the build output, and these
  paths work in production. Do not "fix" them into imports or other
  paths without verifying the built output still serves every image.
- Keep the existing design language and branding consistent; prefer
  real church photos over stock-looking imagery.
- No payment, domain, DNS, or hosting changes without the owner's
  explicit approval.

## Verify before pushing

- `npm install --legacy-peer-deps` (known peer-dependency conflict),
  then `npm run build` and `npm run lint` must both pass.
- After deploy, check the live site: homepage, `/charity` (video +
  gallery), `/leadership`, `/download`, `/services`, `/ministries`,
  and confirm Activities has not come back.
