# Portfolio Website — Project Notes

**Live URL**: https://anas7310.github.io/anas-portfolio/
**Last updated**: December 2026 (v2 redesign: light editorial)

## Overview

Single-page personal portfolio for Anas Yar Khan (Full Stack Developer, Doha). React 19 + Vite 7 + Tailwind CSS v4,
animated with `motion` (Framer Motion, imported from `motion/react`). Contact form via EmailJS. Deployed to GitHub
Pages with `gh-pages`.

**Content source of truth**: `public/documents/Anas_Resume.pdf`. All copy and figures in
`src/constants/index.js` must match the résumé; don't invent metrics, quotes or claims.

## Design system (light editorial)

Defined in `src/index.css` (`@theme`):

| Token | Value | Use |
|---|---|---|
| `paper` | `#F3EFE6` | page background |
| `paper-2` | `#E9E3D6` | panels, row hover |
| `ink` | `#121212` | text, rules, dark band |
| `ink-soft` | `#55514A` | secondary text (6.8:1 on paper) |
| `accent` | `#E2471B` | vermilion: large type and fills only (3.5:1 on paper, so not for small text) |
| `line` | `#1212122E` | hairline rules |

Fonts (Google Fonts, loaded in `index.html`): **Inter Tight** (display/body), **Instrument Serif** italic
(`.serif-accent` words), **JetBrains Mono** (`.label` captions).

Component classes: `.gutter`, `.label`, `.display`, `.serif-accent`, `.link-draw`, `.btn` + `.btn-ink` / `.btn-ghost`,
`.field`. Motion respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` + CSS media query).

## Structure

```
src/
  App.jsx                 ProfileCardProvider > Nav, main (sections), Footer
  constants/index.js      all content: profile (photo, summary, keySkills), projects, metrics, experience, stack,
                          education, documents, socials
  components/
    Nav.jsx               fixed header + scroll progress, mobile full-screen menu, skip link, profile-card button
    MaskText.jsx          line-by-line masked text reveal (used by all big headings)
    SectionHead.jsx       "(01) Label" rule + big title
    Marquee.jsx           scroll-velocity driven band of tools
    hero/HeroScene.jsx    R3F shader dot field (lazy, idle-loaded, skipped on weak devices / saveData)
    projects/             Carousel (3D slides, autoplay, drag), ProjectCard (tilt), Frames (browser/phone), Mocks
                          (animated "Illustration" mocks: rag, approval, ocr, call)
    profile/              ProfileCard modal (context.js has useProfileCard().open); URL #profile opens it
    Chatbot/              old n8n chatbot, NOT mounted, imports removed deps; to be rebuilt on Supabase
  sections/
    Hero, Work (pinned horizontal gallery on desktop, stacked cards on mobile), Metrics (dark band, count-up),
    Experience (expandable highlights), Stack, Credentials, Contact, Footer
```

Section order: Hero → Marquee → Work → Metrics → Experience → Stack → Credentials → Contact → Footer.

## Common edits

- **Projects**: add to `projects` in constants. `slides` is a list of `{type: "browser"|"phone"|"image", src}` or
  `{type: "mock", mock: "rag"|"approval"|"ocr"|"call"}`; `stage` is paper/ink/accent; `href` adds "Visit live site".
- **Images**: convert to WebP before adding to `public/images/`; originals go in `private/unused-assets/originals/`.
- **Experience / metrics / stack / certificates**: edit the matching array in constants.
- Asset paths are relative (`images/...`, `documents/...`) so they work under the `/anas-portfolio/` base path.

## Config

- `.env`: `VITE_APP_EMAILJS_SERVICE_ID`, `VITE_APP_EMAILJS_TEMPLATE_ID`, `VITE_APP_EMAILJS_PUBLIC_KEY`.
  Form field names `name`, `email`, `phone`, `query` must match the EmailJS template.
- `vite.config.js`: `base: "/anas-portfolio/"`.
- ESLint: core `no-unused-vars` can't see JSX use, so `motion` and capitalised names are ignored.

## Commands

- `npm run dev`: dev server
- `npm run build` / `npm run preview`: production build at http://localhost:4173/anas-portfolio/
- `npm run deploy`: build + publish `dist/` to the `gh-pages` branch

## Private / not shipped

- `private/` (gitignored): résumé + cover letter `.tex` sources (contain phone number) and `unused-assets/`
  (v1 models/images and image originals).

## Build

- `manualChunks` splits react / motion / three; three only loads with the lazy hero scene.
- Hero text and buttons don't fade on scroll (only a slight drift); keep it that way.
- `.btn-ghost` hover fills with accent + ink text (no white-on-black hover).
