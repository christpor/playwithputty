# Play with Putty — Study Clone

A faithful front-end study clone of [labs.google/playwithputty](https://labs.google/playwithputty).
Reconstructed from the live bundle (class strings, copy, keyframes, tokens) and a
screen recording — not from guesswork.

> Independent study clone. Not affiliated with, endorsed by, or maintained by Google.
> The "Google Labs" lockup is reproduced only to mirror the layout of the reference page.

## Stack

- React 19 + TypeScript (strict)
- Vite 7
- Tailwind CSS v4
- Lenis smooth scroll
- lucide-react icons
- Zod for external-link validation
- Vitest + Testing Library

## Notable details reproduced

- Font stack `"Google Sans", "Product Sans", system-ui, sans-serif` (source uses no
  web-font for the app; `Instrument Serif` is loaded for the hero hover italic).
- Light-only palette: `#faf9f7` page, `#1f1f1f` ink, `#ECECEC` about band,
  `#A695F4` narrative panel, `#1f1f1f` features band, and the accent set
  `#4ade80 #f87171 #60a5fa #f472b6 #a78bfa #facc15`.
- Morphing Putty blob mark, interactive `PLAY WITH` / `PUTTY` letters with
  hover recolor/rotate + dashed outline, floating collaborator personas,
  scroll-shrinking hero, letter-by-letter reveals, and three live feature demos.

## Commands

```bash
bun install
bun run dev       # local dev
bun run build     # tsc + vite build
bun run test      # vitest
bun run preview   # preview the production build
```

## Deploy

Vercel (Vite static). Project: `playwithputty-clone-por`.
