/**
 * Resolve a bundled public asset path.
 * @param path - Path relative to the public assets directory.
 * @returns Absolute URL path served by Vite.
 */
export function asset(path: string): string {
  return `/assets/${path.replace(/^\/+/, "")}`;
}

/** Palette used across the Putty experience. */
export const PUTTY_COLORS = [
  "#4ade80",
  "#f87171",
  "#60a5fa",
  "#f472b6",
  "#a78bfa",
  "#facc15",
] as const;
