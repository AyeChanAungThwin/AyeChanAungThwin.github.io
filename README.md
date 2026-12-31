# Aye Chan Aung Thwin — Portfolio (AyeChanAungThwin.github.io)

A static, dependency-free personal portfolio for **Aye Chan Aung Thwin** (Software Engineer).
Built with plain **HTML + CSS + JavaScript** — no frameworks, no bundler, no `npm install`.
The files on disk are the shipped artifact.

Original site: https://ayechanaungthwin.github.io/

## Features

- **Hero** — "Hi, I am Aye Chan" over the static line **"I build a software that"** and a
  typewriter cycling **14 endings** (`data-words` JSON: ships products. / solves real problems. /
  simplifies daily tasks. / automates repetitive workflows. / …). Live age computed year-only from
  `data-birth-year="1995"`. Looping profile video (muted three ways, no controls, poster fallback).
- **Animated stat counters** — Portfolios **23** / Languages **10** / Disciplines **6**
  (`.stat-num[data-count]`).
- **CTA row** — View my work, Get in touch (mailto), **Buy me a coffee**
  (buymeacoffee.com/ayechanaungthwin).
- **Services** — six discipline cards: Web Design & Development, Mobile, Desktop, Embedded,
  AutoCAD Drafter, **AI Engineer** (taca-cli · Python · Local LLMs · AI Video), plus the
  "...and everything in between" photo card.
- **02 Skills & Stack** — the About world view:
  - **3D skills sphere** at the top, stretched the section's full width down to the progress bars
    (TagCloud.js 2.2.0 via jsdelivr CDN; 25 technologies from `data-languages` JSON incl.
    SPRING, SPRINGBOOT, GO, DART, KOTLIN, NODEJS, ASSEMBLY, AUTOCAD).
  - Numbered list **01–07** (CSS `decimal-leading-zero` counter): responsive web pages,
    languages (10), databases, frameworks (Spring, **SpringBoot**, Hibernate, Angular, Node,
    Bootstrap), Local CLI Creation / AI Automation / AI Video Gen (**taca-cli** links to
    github.com/AyeChanAungThwin/taca-cli), Reverse Engineering (jailbreaking/cracking,
    obfuscation, deobfuscation), Tools (ConfuserEx GUI/Deobfuscate/String Decryptor/Switch Killer,
    UnconfuserEx, IDA SDK) with a **Download ↗** button to
    https://www.mediafire.com/file/5ahwe5s6lxql7y2/Obfuscator.7z/file.
  - **11 animated progress bars** — `data-level` 90/85/80/75/70/65/60/55/50/48/46, filled by
    IntersectionObserver; each label `%` matches its `data-level`.
- **Degrees** and **Certificates & Recognitions** — compact card grids.
- **Work grid** — 21 project cards filterable by chips (`data-cat`, space-separated; includes
  `ai`); featured **taca-cli** card with copy-to-clipboard install one-liner.
- **Site-wide** — dark/light theme (dark default, pre-paint apply, sessionStorage `acat-theme`),
  custom cursor (pointer devices only), scroll-spy nav, glassmorphism header, scroll progress
  bar, reveal-on-scroll, 3D tilt cards, ambient nebula/grid/grain background.
- **Small screens** — mobile menu locks body scroll (`body.nav-locked`), near-opaque fixed
  header (≤760px), `scroll-padding-top` so anchors land below the header, typed line wraps
  ≤900px, sphere keeps full width with extra bottom spacing.
- **Accessibility** — `prefers-reduced-motion`: global animation freeze; the sphere renders a
  static word cloud instead (JS-side, no per-widget CSS exemption); focus-visible outlines; ARIA
  labels; `overflow-wrap: anywhere` for long transliterated names.

## Project structure

```
AyeChanAungThwin.github.io/
├── index.html            # All content + data via data-* attributes
│                         #   (data-words, data-count, data-level, data-languages,
│                         #    data-cat, data-birth-year)
├── css/
│   ├── style.css?v=10    # Design tokens (:root), all section styles, RESPONSIVE
│   │                     #   (900/760/480px), reduced-motion, nav-locked
│   └── sphere.css?v=1    # 3D skills sphere: .skill-sphere, injected .tagcloud,
│                         #   .is-static reduced-motion fallback
├── js/
│   └── index.js          # One IIFE; boot() runs 15 initializers in order:
│                         #   theme, scrollHeader, mobileMenu, scrollSpy, reveal,
│                         #   typewriter, counters, skills, skillSphere, tilt,
│                         #   cursor, work, profileVideo, age, year
├── img/                  # profile-video.mp4, aye-chan-01.png (poster/og:image),
│                         #   my-service-cover.png, certificate images
├── TACA.md               # Agent-facing build/architecture/conventions notes
├── README.md             # This file
└── .gitignore
```

Note: `css/robot.css` (the old CSS-only swinging-robot diorama) was **removed** and replaced by
the 3D skills sphere; no `.robot-stage` markup or rules exist anymore.

## Run & verify

```bash
# Serve (opening index.html directly also works)
cd AyeChanAungThwin.github.io && python3 -m http.server 8000   # → http://localhost:8000

# De-facto build gate (no build system exists)
node --check js/index.js
node -e '<assertions>'                   # tag balance, data-level ladder,
                                         # data-words/data-languages JSON, CSS braces
# → prints BUILD_VERIFY_OK on success
```

No lint config, no CI. Cache busting: bump `?v=` on the `<link>` tags in `index.html` whenever a
stylesheet changes (`style.css?v=10`, `sphere.css?v=1`).

## Editing quick reference

- **Add a typewriter ending** → `data-words` JSON in `#typewriter` (keep valid JSON: single-quoted
  attribute, double quotes inside).
- **Add a sphere technology** → `data-languages` JSON on `.skill-sphere`.
- **Add a skill bar** → one `.skill` block; the visible `%` label must equal `data-level`.
- **Add a stack list item** → `<li>` in `ol.about__list`; the `NN —` prefix is automatic.
- **Add a project** → `a.work-card` with space-separated `data-cat` **and** a matching `.chip`.
- **Change a hero stat** → `data-count` on the `.stat-num`.
- **Every comment** in code files starts with `TACA says:`.

## Deployment

GitHub Pages from the repo root (index.html at top level). Git is operated by the owner — no
commits/pushes are made on their behalf.
