# Play with Putty (study clone)

A front-end study clone of https://labs.google/playwithputty, rebuilt as a small Vite + React + TypeScript app. The goal of this repo is design fidelity you can inspect: real tokens, real motion curves, and component code that maps directly to what the source page renders.

This is not a pixel-traced screenshot copy. The layout, copy, palette, type stack, and motion were decompiled from the live production bundle (`index-*.js` / `index-*.css`) and cross-checked against a 35-second screen recording. Where something could not be proven (visual parity by eye, unseen hover/mobile states), it is called out as unverified.

Independent study clone. Not affiliated with, endorsed by, or maintained by Google. The Google Labs lockup is included only to mirror the reference layout; brand assets remain the property of their owners.

## Live and source

- Live deploy: https://playwithputty-clone-por.vercel.app
- Repository: https://github.com/christpor/playwithputty
- Reference: https://labs.google/playwithputty

## Installation (30-second setup)

<details>
<summary>bun (recommended)</summary>

```bash
git clone https://github.com/christpor/playwithputty.git
cd playwithputty
bun install
```

</details>

<details>
<summary>npm</summary>

```bash
git clone https://github.com/christpor/playwithputty.git
cd playwithputty
npm install
```

</details>

Run / build:

```bash
bun run dev       # local dev server (Vite)
bun run build     # tsc -b && vite build
bun run test      # vitest run
bun run preview   # serve the production build
```

## Design system

This section is the source of truth for the clone's visual language. Every value below is implemented in code (see `src/styles/globals.css`, `src/lib/asset.ts`, and the feature components).

### Palette

| Token | Value | Role |
|---|---|---|
| `--putty-cream` | `#faf9f7` | page background / light surface |
| `--putty-ink` | `#1f1f1f` | primary text / dark band |
| `--putty-panel` | `#ececec` | about/media band |
| `--putty-surface` | `#f1f0ee` | card/block surface |
| `--putty-green` | `#008a3e` | "collaborative" accent |
| Narrative panel | `#a695f4` | About narrative background |
| Feature accents | `#60a5fa` `#f472b6` `#f87171` | core-feature cards |
| Playful set | `#4ade80 #f87171 #60a5fa #f472b6 #a78bfa #facc15` | blob, letters, personas, CTA |

Theme is light-only (`<meta name="color-scheme" content="only light">` in `index.html`). Selection highlight is `#dcfce7`.

### Typography

| Role | Stack | Notes |
|---|---|---|
| Body / UI | `"Google Sans", "Product Sans", system-ui, sans-serif` | matches the source app stack; resolves to system-ui when Google Sans is unavailable |
| Hero display | `"Google Sans Flex", "Google Sans", system-ui, sans-serif` | `font-variation-settings: "wght" 700, "GRAD" 0, "opsz" 144` |
| Hover italic accent | `"Instrument Serif", serif` (Google Fonts) | used for the alternating hero-letter hover state |

The source page loads Google Sans fonts for the cookie bar; the app itself uses the system stack above. That is why the clone keeps the same stack instead of bundling a Google-only font.

### Motion

Motion is CSS-first and deterministic (no guessed spring libraries for the core loops).

| Motion | Implementation | Feel |
|---|---|---|
| Putty blob morph | `PuttyLogo` cycles radius/colour/rotation every 1500 ms; dashed halo on hover | playful, alive (`cubic-bezier(0.4,0,0.2,1)`, 1200 ms) |
| Hero letter hover | per-letter translate/rotate/scale + colour swap; `P`/`T` get dashed outline | punchy (`cubic-bezier(0.175,0.885,0.32,1.275)`) |
| Floating personas | `requestAnimationFrame` drift toward pointer with damped velocity | weighted, collaborative |
| Hero scroll shrink | sticky hero scales to `0.6` and fades on scroll | cinematic handoff to content |
| Letter reveal | IntersectionObserver stagger (`translateY(20px)` -> 0, per-char delay) | editorial reveal |
| CTA blob | `ambient-blob` border-radius/scale loop, 12 s | soft breathing |
| Feature demos | timed micro-loops (typing cursors, block pop `0.5s cubic-bezier(.34,1.56,.64,1)`, history rotation) | product-behaviour previews |
| Smooth scroll | Lenis (`lerp: 0.1`, smoothWheel) | weighted scroll |
| Reduced motion | `prefers-reduced-motion` collapses durations/iterations | accessible fallback |

Keyframes live in `src/styles/globals.css`: `sine-float`, `ambient-blob`, `sparkle`, `shimmer`, `scan`, `pop-in`, `rotate-dash`.

### Layout and composition

- Page frame: sticky hero (`60vh` mobile / `100vh` desktop) that scales down as the About band slides over it (`z-30`).
- Hero: dot-grid backdrop (`radial-gradient` 64px), centred oversized wordmark (`min(180px, calc((100vw - 64px)/5.5))`), floating persona cursors (md+), waitlist CTA, scroll cue.
- About: framed YouTube embed (`16:9`, rounded 16px, `#ECECEC` border frame) over a violet (`#A695F4`) narrative panel with staggered letter reveal.
- Core Features: dark `#1f1f1f` band, 3-column grid (md:2 / lg:3), 40px-radius cards with live demos and scroll-in rise.
- Footer: wordmark + Google Labs lockup + Privacy/Terms links + study-clone notice.
- Responsive: mobile-first; persona cursors and some absolute layout only activate at `md` (768px) and above; grids collapse to one column.

## Why this exists

1. **Problem:** "Clone this site" usually turns into guessed colours, wrong fonts, and generic motion.
   **Fix:** Tokens and motion are lifted from the decompiled production CSS/JS (`#faf9f7`, `#1f1f1f`, `#008a3e`, the exact keyframe names/curves, the real copy and link targets) and wired into named variables/components.

2. **Problem:** Hero motion is often faked with a random library and loses the original feel.
   **Fix:** The hero keeps the source behaviours: per-letter hover recolour/rotate with the `0.175,0.885,0.32,1.275` pop curve, morphing blob mark, pointer-leaning persona drift via `requestAnimationFrame`, and scroll-driven scale/opacity.

3. **Problem:** Clones drift because there is no single place explaining the design decisions.
   **Fix:** This README is the human/agent design brief (palette, type, motion, layout). The code mirrors it 1:1: `src/styles/globals.css` (tokens/motion), `src/lib/asset.ts` (palette), `src/lib/links.ts` (validated external links), and feature folders per section.

4. **Problem:** External links and "done" claims are easy to fake.
   **Fix:** Links are Zod-validated (`src/lib/links.ts`), UI is covered by Vitest + Testing Library (`src/lib/__tests__/links.test.ts`, component tests), and the deploy is verified by HTTP checks.

## Project structure

```text
.
├── index.html
├── package.json
├── vite.config.ts
├── vercel.json
├── public/
│   └── assets/                 # favicon.svg, google-labs-lockup.png
└── src/
    ├── main.tsx                # entry
    ├── App.tsx                 # composition + Lenis + scroll-shrink hero
    ├── styles/
    │   └── globals.css         # tokens, keyframes, reduced-motion
    ├── lib/
    │   ├── asset.ts            # asset() helper + PUTTY_COLORS
    │   └── links.ts            # Zod-validated external links
    ├── types/
    │   └── index.ts            # Persona / Feature types
    ├── components/
    │   ├── common/             # Navbar, Footer, PuttyLogo, PersonaIcon
    │   └── ui/                 # RevealText
    └── features/
        ├── hero/               # Hero, InteractiveHeadline, FloatingPersonas
        ├── about/              # AboutSection (film + narrative)
        └── features/           # FeaturesSection + demos/*
```

Key files (verified):

- [src/styles/globals.css](./src/styles/globals.css) — design tokens and keyframes
- [src/App.tsx](./src/App.tsx) — page composition, Lenis, sticky-hero shrink
- [src/features/hero/Hero.tsx](./src/features/hero/Hero.tsx) — headline, CTA, scroll cue
- [src/features/hero/InteractiveHeadline.tsx](./src/features/hero/InteractiveHeadline.tsx) — per-letter hover motion
- [src/components/common/PuttyLogo.tsx](./src/components/common/PuttyLogo.tsx) — morphing blob mark
- [src/features/about/AboutSection.tsx](./src/features/about/AboutSection.tsx) — embed + violet narrative
- [src/features/features/FeaturesSection.tsx](./src/features/features/FeaturesSection.tsx) — dark band + demo cards
- [src/lib/links.ts](./src/lib/links.ts) — external-link schema

## Context and design guide for humans and agents

This block is the handoff context so a future human or agent can extend the clone without drifting from the design.

- **Design taste:** playful but clean. Bright candy accents on a warm paper base (`#faf9f7`), not neon-on-black. Motion should feel springy/weighted, never jerky.
- **Do not guess fonts.** Keep the body stack as `"Google Sans", "Product Sans", system-ui, sans-serif` and the hero display as `"Google Sans Flex", ...`; use Instrument Serif only for the hover-italic letter accent.
- **Do not invent colours.** Reuse the tokens in `src/styles/globals.css` / `PUTTY_COLORS` in `src/lib/asset.ts`. New accents must come from the playful set already in use.
- **Motion rules:** prefer CSS keyframes / small rAF loops already in the codebase; keep easing explicit; respect `prefers-reduced-motion` (already global).
- **Component boundaries:** one section = one feature folder; shared primitives go in `src/components/common` or `src/components/ui`; no flat dump into `src/`.
- **Truth over polish:** if a state was not observed in the source (hover, mobile drawer, modal), label it unverified rather than faking confidence.
- **Safe change path:** edit the token/component -> `bun run test` -> `bun run build` -> preview. For deploy, use preview then promote (see `vercel.json` / Vercel project `playwithputty-clone-por`).

## Verification

```bash
bun run test
bun run build
```

Current verified state (2026-12-12): typecheck clean, 7/7 tests passing, production build succeeds, live deploy returns HTTP 200 with the correct title and assets.

Honest gaps:
- Visual parity was not eyeballed by an image-capable model in this session; fidelity comes from decompiled source values and recording-driven structure.
- Hover/modal/mobile-only states not captured live are best-effort and should be visually checked against the reference.

## License

No `LICENSE` file is present in this repository. This is a study/portfolio clone for learning purposes; original design, brand, and assets belong to Google / the original creators. Do not present this work as an official Google product.
