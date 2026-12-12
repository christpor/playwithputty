import type { ReactElement } from "react";

export interface PersonaIconProps {
  /** Pixel size of the avatar. */
  size?: number;
  /** Fill colour of the silhouette. */
  fill?: string;
  /** Outline colour. */
  stroke?: string;
  /** Outline width. */
  strokeWidth?: number;
  /** Extra classes. */
  className?: string;
}

/**
 * Minimal collaborator silhouette used for the live cursor personas.
 * Recreated as inline SVG to match the source's filled, white-stroked avatar.
 * @param props - Avatar rendering options.
 * @returns The persona SVG.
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
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M16 4c3.2 0 5.6 2.7 5.6 6.4 0 2.5-1 4.6-2.6 5.7 2.9 1.2 5 3.6 5.6 7 .2 1.4-.9 2.6-2.3 2.6H9.7c-1.4 0-2.5-1.2-2.3-2.6.6-3.4 2.7-5.8 5.6-7C11.4 15 10.4 12.9 10.4 10.4 10.4 6.7 12.8 4 16 4Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}
