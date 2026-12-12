# TODO — Play with Putty clone (playwithputty-clone-por)
Goal: A faithful Vite/React/Tailwind-v4 clone of labs.google/playwithputty (design, system font, CSS animations, light palette, interactions) deployed at https://playwithputty-clone-por.vercel.app
States: [ ] todo · [~] doing · [x] done · [?] research · [!] blocked

- [x] T0: Evidence bundle (JS/CSS/favicon/logo) into .clone-use/evidence | verify: index.js downloaded (228KB)
- [x] T1: Sample recording frames | verify: 20 frames in .clone-use/frames
- [x] T2: Scaffold Vite+React+TS+Tailwind4, tokens, fonts | verify: `bun run build` (exit 0)
- [x] T3: Navbar + Footer shell | verify: tsc + Navbar test (2 pass)
- [x] T4: Hero with interactive letters + floating personas | verify: Hero test (2 pass)
- [x] T5: Body sections (about/film/purple panel + features) | verify: build exit 0
- [x] T6: Zod-validated external links + Lenis smooth scroll | verify: links test (3 pass)
- [x] T7: Responsive layout + mobile breakpoints | verify: build + tailwind classes
- [x] T8: Tests + JSDoc + strict TS | verify: `bunx vitest run` (7 pass), tsc clean
- [x] T9: Git init + gh repo create + push | verify: https://github.com/christpor/playwithputty
- [x] T10: Vercel deploy + health check | verify: HTTP 200, correct title, assets 200
- [x] T11: Live at playwithputty-clone-por.vercel.app | verify: `curl` 200

## Unverified (honest gaps)
- Pixel/visual parity: model cannot view images; layout comes from decompiled source, not eyeballing frames.
- Unseen interaction states (hover/modal/mobile drawer) — no live-browser capture was run.
