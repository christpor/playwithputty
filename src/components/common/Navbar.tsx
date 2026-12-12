import type { ReactElement } from "react";
import { PuttyLogo } from "./PuttyLogo";
import { asset } from "../../lib/asset";

export interface NavbarProps {
  /** Reserved for the source's dark-mode state (light-only by default). */
  isDarkMode?: boolean;
}

/**
 * Fixed top navigation: Putty mark + wordmark + Experiment badge, a centred
 * Google Labs lockup, and the waitlist call to action.
 * @param props - Theme flag.
 * @returns The navigation bar.
 */
export function Navbar({ isDarkMode = false }: NavbarProps): ReactElement {
  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b backdrop-blur-sm transition-colors duration-700 ${
        isDarkMode
          ? "border-white/10 bg-[#1f1f1f]/90"
          : "border-gray-100 bg-[#faf9f7]/90"
      }`}
    >
      <div className="relative mx-auto flex max-w-[1400px] items-center justify-between px-4 py-4 md:px-8 md:py-6">
        <div
          className={`relative z-[60] flex items-center gap-2 text-lg font-bold tracking-[-0.015em] transition-colors duration-700 md:gap-3 md:text-2xl ${
            isDarkMode ? "text-white" : "text-black"
          }`}
        >
          <div className="shrink-0">
            <PuttyLogo size={32} />
          </div>
          <span className="whitespace-nowrap">Play with Putty</span>
          <span
            className={`hidden rounded-full border px-3 py-1 text-[10px] font-bold uppercase leading-none tracking-wider transition-colors duration-700 lg:inline-block ${
              isDarkMode
                ? "border-white/20 bg-white/10 text-white/80"
                : "border-black/10 bg-black/5 text-black/60"
            }`}
          >
            Experiment
          </span>
        </div>

        <div className="absolute left-1/2 top-1/2 z-[60] hidden -translate-x-1/2 -translate-y-1/2 items-center gap-3 sm:flex">
          <img
            src={asset("google-labs-lockup.png")}
            alt="Google Labs"
            className="h-4 transition-all duration-700 md:h-6"
          />
        </div>

        <div
          className={`relative z-[60] flex gap-1 text-xs font-medium transition-colors duration-700 md:gap-4 md:text-sm ${
            isDarkMode ? "text-gray-400" : "text-black"
          }`}
        >
          <a
            href="https://forms.gle/w6vsefC2Vne2vucJA"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer whitespace-nowrap rounded-full px-3 py-2 transition-[background-color] hover:bg-black/5 md:px-5 md:py-2.5"
          >
            Join the Waitlist
          </a>
        </div>
      </div>
    </nav>
  );
}
