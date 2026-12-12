# TODO — Play with Putty clone (playwithputty-clone-por)
Goal: A faithful Vite/React/Tailwind-v4 clone of labs.google/playwithputty (design, system font, CSS animations, light palette, interactions) deployed at https://playwithputty-clone-por.vercel.app
States: [ ] todo · [~] doing · [x] done · [?] research · [!] blocked

- [ ] T0: Evidence bundle (JS/CSS/favicon/logo) into .clone-use/evidence | file: `.clone-use/evidence/` | verify: `test -s .clone-use/evidence/index.js`
- [ ] T1: Sample recording frames at scene cuts + grid | file: `.clone-use/frames/` | verify: `test -s .clone-use/frames/f21.jpg`
- [ ] T2: Scaffold Vite+React+TS+Tailwind4, tokens, fonts | file: `src/styles/tokens.css` | verify: `bun run build`
- [ ] T3: Navbar + Footer shell | file: `src/components/common/Navbar.tsx` | verify: `bunx tsc --noEmit`
- [ ] T4: Hero with Putty CSS animation | file: `src/features/hero/Hero.tsx` | verify: `bunx tsc --noEmit`
- [ ] T5: Body sections from recording | file: `src/features/sections/` | verify: `bunx tsc --noEmit`
- [ ] T6: Waitlist form (Zod) + modal + Lenis | file: `src/components/ui/WaitlistDialog.tsx` | verify: `bunx vitest run`
- [ ] T7: Responsive 375/768/1440 + mobile drawer | file: `src/components/common/MobileNav.tsx` | verify: `bun run build`
- [ ] T8: Tests + JSDoc + file-length gate | file: `src/**/__tests__/` | verify: `bunx vitest run`
- [ ] T9: Git init + gh repo create + push | file: `.gitignore` | verify: `git -C . rev-parse HEAD`
- [ ] T10: Vercel preview deploy + health check | file: `.vercel/project.json` | verify: `test -s .vercel/project.json`
- [ ] T11: Vercel prod deploy to playwithputty-clone-por.vercel.app | file: `vercel.json` | verify: `curl -sfI https://playwithputty-clone-por.vercel.app`
