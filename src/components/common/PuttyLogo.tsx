import { useEffect, useState, type ReactElement } from "react";

const BLOB_COLORS = ["#4ade80", "#60a5fa", "#f87171", "#f472b6"] as const;

const RADII = [
  "30% 70% 70% 30% / 30% 30% 70% 70%",
  "60% 40% 30% 70% / 60% 30% 70% 40%",
  "40% 60% 50% 50% / 60% 40% 40% 60%",
  "30% 60% 70% 40% / 50% 60% 30% 60%",
] as const;

export interface PuttyLogoProps {
  /** Pixel size of the square mark. */
  size?: number;
  /** Extra classes applied to the wrapper. */
  className?: string;
}

/**
 * The morphing Putty blob mark: cycles colour + border-radius, rotates, and
 * reveals a dashed halo on hover.
 * @param props - Logo sizing and class options.
 * @returns The animated blob logo.
 */
export function PuttyLogo({ size = 24, className = "" }: PuttyLogoProps): ReactElement {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % BLOB_COLORS.length);
    }, 1500);
    return () => window.clearInterval(timer);
  }, []);

  const radius = RADII[index];

  return (
    <div
      className={`group relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <div
        className="absolute inset-0 transform-gpu transition-all duration-[1200ms]"
        style={{
          borderRadius: radius,
          backgroundColor: BLOB_COLORS[index],
          transform: `rotate(${index * 45}deg) scale(${1 + (index % 2) * 0.1})`,
          transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-[-4px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          borderRadius: radius,
          border: `2px dashed ${BLOB_COLORS[index]}`,
          animation: "rotate-dash 10s linear infinite",
        }}
      />
    </div>
  );
}
