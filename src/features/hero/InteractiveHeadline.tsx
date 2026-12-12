import { useState, type ReactElement } from "react";
import { PUTTY_COLORS } from "../../lib/asset";

export interface InteractiveHeadlineProps {
  /** Text to render letter-by-letter. */
  text: string;
  /** Offset so each row keeps a continuous colour cadence. */
  startIndex?: number;
}

/**
 * Big hero wordmark whose letters spring up, recolour, and rotate on hover.
 * `P`/`T` letters also reveal a dashed outline. Mirrors the source's per-letter
 * `Zl` renderer.
 * @param props - Text row and starting index.
 * @returns The interactive headline row.
 */
export function InteractiveHeadline({
  text,
  startIndex = 0,
}: InteractiveHeadlineProps): ReactElement {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <span className="flex flex-nowrap justify-center overflow-visible pb-4">
      {text.split("").map((char, position) => {
        const index = startIndex + position;
        const active = hovered === index;
        const color = PUTTY_COLORS[index % PUTTY_COLORS.length];
        const rotate = active ? (index % 2 === 0 ? 12 : -12) : 0;
        const scale = active ? 1.25 : 1;
        const serif = active && index % 4 === 1;
        const outline = active && (char === "P" || char === "T");

        return (
          <span
            key={`${char}-${index}`}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            className="relative inline-block select-none"
            style={{
              whiteSpace: char === " " ? "pre" : "normal",
              zIndex: active ? 50 : 10,
            }}
          >
            <span
              aria-hidden="true"
              className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                active ? "opacity-100" : "opacity-0"
              }`}
              style={{
                color: active ? color : "inherit",
                fontFamily: serif ? '"Instrument Serif", serif' : "inherit",
                fontStyle: serif ? "italic" : "normal",
                transform: `translate3d(0, ${active ? -26 : 0}px, 0) rotate(${rotate}deg) scale(${scale})`,
                transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                pointerEvents: "none",
              }}
            />
            <span
              className="relative transition-all duration-500"
              style={{
                color: active ? color : "inherit",
                fontFamily: serif ? '"Instrument Serif", serif' : "inherit",
                fontStyle: serif ? "italic" : "normal",
                display: "inline-block",
                transform: `translate3d(0, ${active ? -26 : 0}px, 0) rotate(${rotate}deg) scale(${scale})`,
                transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              }}
            >
              {outline && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[-5%] rounded-xl"
                  style={{ outline: `2px dashed ${color}` }}
                />
              )}
              {char}
            </span>
          </span>
        );
      })}
    </span>
  );
}
