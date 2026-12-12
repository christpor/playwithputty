import type { ReactElement } from "react";

export interface PersonaIconProps {
  /** Pixel size of the cursor glyph. */
  size?: number;
  /** Fill colour of the pointer. */
  fill?: string;
  /** Outline colour. */
  stroke?: string;
  /** Outline width. */
  strokeWidth?: number;
  /** Extra classes. */
  className?: string;
}

/**
 * Collaborator cursor glyph, matching the source's lucide `mouse-pointer-2`
 * icon (size 38, black fill, white stroke) rather than a human avatar.
 * Inlined so geometry cannot drift with a lucide version bump.
 * @param props - Cursor rendering options.
 * @returns The persona pointer SVG.
 */
export function PersonaIcon({
  size = 32,
  fill = "black",
  stroke = "white",
  strokeWidth = 2,
  className = "",
}: PersonaIconProps): ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" />
    </svg>
  );
}
