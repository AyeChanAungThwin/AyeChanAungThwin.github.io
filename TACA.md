# TACA — AyeChanAungThwin.github.io (static portfolio) notes

## Build & test
- No build system: plain HTML/CSS/JS — no package.json, no bundler, no `npm install`. Do not add one for content edits.
- Run: open `index.html` directly, or `python3 -m http.server` from `AyeChanAungThwin.github.io/` (any static server). Deploys as GitHub Pages from the repo root.
- Verify before declaring work done (de-facto build gate; static scans alone do not count):
  `cd AyeChanAungThwin.github.io && node --check js/index.js && node -e '<assertions>'` — a node one-liner asserting
  invariants (HTML tag balance, `data-level` ladder, `data-words`/`data-languages` JSON parse,
  CSS brace balance) must exit 0; convention prints `BUILD_VERIFY_OK`.
- Cache busting: bump `?v=` on the `<link>` tags in index.html whenever `css/style.css` (`?v=10`)
  or `css/sphere.css` (`?v=1`) changes, or users get stale styles.

## Architecture
- `index.html` — all content and data. Pre-paint theme script (sessionStorage `acat-theme`, dark default).
  Sections: hero (typewriter `#typewriter[data-words]` JSON + `.stat-num[data-count]` counters), services,
  about (`.skill-sphere[data-languages]` 3D sphere + `ol.about__list` items 01–07 + `.skill__bar span[data-level]`
  progress bars), degrees, certificates, work grid (`a.work-card[data-cat]` space-separated, taca-cli card with
  copy-to-clipboard install cmd), contact, footer. TagCloud CDN (jsdelivr, pinned 2.2.0) loads before js/index.js.
- `js/index.js` — single IIFE; `boot()` calls 15 `init*` in order: theme, scrollHeader, mobileMenu (toggles
  `body.nav-locked` scroll lock), scrollSpy, reveal (IntersectionObserver), typewriter (cycles `data-words`;
  reduced-motion → first word), counters, skills (IO threshold .4; sets width from `data-level`%), skillSphere
  (`TagCloud(stage, data-languages)`; reduced motion or CDN absent → static `.is-static` cloud; guarded by
  `typeof TagCloud`), tilt, cursor, work (chip filter matches `data-cat`), profileVideo, age (`data-birth-year`), year.
  Helpers `$`/`$$`; `reducedMotion` from matchMedia.
- `css/style.css` — `:root` tokens (`--header-h:72px`, `--accent`, `--accent-2`, `--grad`, `--ease`, `--radius`),
  reset, all section styles, RESPONSIVE block (900/760/480px), reduced-motion freeze, `body.nav-locked`,
  `html { scroll-padding-top: calc(var(--header-h) + 12px) }`.
- `css/sphere.css` — scoped styles for the TagCloud sphere (`.skill-sphere`, injected `.tagcloud`, `.is-static` fallback).
- `img/` — profile video + poster, service cover, certificate images.
- Flow: content/data live in HTML `data-*` attributes → JS reads `dataset` and animates → CSS styles from tokens.
  No framework, no templating, no state beyond sessionStorage.

## Conventions & gotchas
- Every comment in a code file starts `TACA says:` (`//`, `/* */`, `<!-- -->`). No bare comments.
- Edit content via the HTML attributes, not JS: keep `data-words`/`data-languages` valid JSON (single-quoted
  attribute, double quotes inside); a bar's visible `%` label must equal its `data-level` (JS animates from the
  attribute only).
- Hero pairing: static line "I build a software that" + typed-line word list; typed line is nowrap on desktop and
  wraps ≤900px — preserve both behaviors.
- About layout is single-column at ALL widths: sphere first (top), stretched full width (`.about__media{width:100%}`)
  down to the progress bars; ≤900px adds `margin-bottom:2.2rem` + `.about__body{clear:both}`. Do not reintroduce
  two columns or width caps.
- `css/robot.css` is deleted and no `.robot-stage` rules exist anywhere — do not re-add them. README.md still
  describes the robot diorama, `?v=7` and "14 initializers": README is stale, the code is truth.
- Scroll/anchors: fixed header — keep `scroll-padding-top`; ≤760px the header is near-opaque and the mobile menu
  must toggle/remove `nav-locked` in sync or the page scrolls under the menu (the reported "overlap" bug).
- Work filter: a new category needs BOTH a `.chip` button and `data-cat` on cards (space-separated; `ai` exists).
- Reduced motion is frozen globally in style.css; the sphere opts out in JS (static cloud) — no per-widget CSS exemptions.
- External deps: TagCloud CDN + Google Fonts only; the site must degrade gracefully offline (typeof guard, video poster).
- Git: `.gitignore` exists; never `git init`/`commit`/`push` unprompted — the user runs git themselves.
