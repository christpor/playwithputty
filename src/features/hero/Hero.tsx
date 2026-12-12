import { useEffect, useState, type ReactElement } from "react";
import { ArrowDown } from "lucide-react";
import { InteractiveHeadline } from "./InteractiveHeadline";
import { FloatingPersonas } from "./FloatingPersonas";

const BUTTON_COLORS = ["#4ade80", "#60a5fa", "#f87171", "#f472b6", "#facc15", "#a78bfa"];
const COLLAB_COLORS = ["#008a3e", "#10b981", "#3b82f6", "#f472b6", "#facc15"];

export interface HeroProps {
  /** Scroll the page to the about section. */
  onAboutClick: () => void;
}

/**
 * Landing hero: dot-grid backdrop, floating collaborators, the interactive
 * `PLAY WITH` / `PUTTY` wordmark, subheading, and the waitlist CTA.
 * @param props - About-scroll callback.
 * @returns The hero section.
 */
export function Hero({ onAboutClick }: HeroProps): ReactElement {
  const [mounted, setMounted] = useState(false);
  const [collabHover, setCollabHover] = useState(false);
  const [buttonColor, setButtonColor] = useState<string>("#4ade80");

  useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 50);
    return () => window.clearTimeout(timer);
  }, []);

  const reveal = (delayClass: string) =>
    `transition-all duration-1000 ${delayClass} ${
      mounted ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
    }`;

  return (
    <section className="relative flex-1 bg-[#faf9f7] px-4 pb-10 pt-20 text-center text-[#1f1f1f] md:flex-none md:px-8 md:pb-64 md:pt-44">
      <div className="putty-dot-grid pointer-events-none absolute inset-0" />
      <FloatingPersonas />

      <div className="relative z-[60] mx-auto flex max-w-[1400px] flex-col items-center">
        <h1
          className="mb-4 flex cursor-default select-none flex-col items-center text-[min(180px,calc((100vw_-_64px)/5.5))] font-bold leading-[0.85] tracking-[-0.05em] md:mb-12"
          style={{
            fontFamily: '"Google Sans Flex", "Google Sans", system-ui, sans-serif',
            fontVariationSettings: '"wght" 700, "GRAD" 0, "opsz" 144',
          }}
        >
          <InteractiveHeadline text="PLAY WITH" startIndex={0} />
          <InteractiveHeadline text="PUTTY" startIndex={"PLAY WITH".length} />
        </h1>

        <p
          className={`mb-4 max-w-2xl cursor-default text-xl font-normal leading-snug text-[#1f1f1f] md:mb-6 md:text-2xl ${reveal("delay-700")}`}
          style={{ letterSpacing: "-0.01em" }}
        >
          A research experiment in{" "}
          <br className="md:hidden" />
          <span className="relative inline-block">
            <span
              onMouseEnter={() => setCollabHover(true)}
              onMouseLeave={() => setCollabHover(false)}
              className={`relative z-10 inline-flex cursor-default rounded-lg px-1.5 py-0.5 font-bold text-[#008a3e] transition-colors ${
                collabHover ? "bg-transparent" : "bg-green-100"
              }`}
            >
              {"collaborative".split("").map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  className="inline-block transition-colors duration-300"
                  style={{
                    color: collabHover
                      ? COLLAB_COLORS[index % COLLAB_COLORS.length]
                      : "inherit",
                  }}
                >
                  {char}
                </span>
              ))}
            </span>{" "}
            vibe coding
          </span>
        </p>

        <a
          href="https://forms.gle/w6vsefC2Vne2vucJA"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() =>
            setButtonColor(BUTTON_COLORS[Math.floor(Math.random() * BUTTON_COLORS.length)])
          }
          className={`group relative inline-block rounded-full px-10 py-4 text-lg font-medium transition-all duration-500 md:py-5 ${reveal("delay-900")}`}
        >
          <span className="relative z-10 font-medium text-black">Join the Waitlist</span>
          <div
            className="absolute inset-0 rounded-full transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:inset-[-10px]"
            style={{ backgroundColor: buttonColor, animation: "ambient-blob 12s ease-in-out infinite" }}
          />
        </a>

        <button
          type="button"
          onClick={onAboutClick}
          aria-label="Scroll to about section"
          className="mt-4 animate-bounce cursor-pointer text-black/30 md:mt-8"
        >
          <ArrowDown size={32} />
        </button>
      </div>
    </section>
  );
}
