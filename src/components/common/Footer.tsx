import type { ReactElement } from "react";
import { PuttyLogo } from "./PuttyLogo";
import { asset } from "../../lib/asset";

/**
 * Page footer: wordmark + Experiment badge, centred Google Labs lockup, and
 * Privacy / Terms links.
 * @returns The footer.
 */
export function Footer(): ReactElement {
  return (
    <footer className="border-t border-gray-100 bg-[#faf9f7] px-8 py-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="relative flex flex-col items-center justify-between gap-12 font-medium text-gray-600 md:flex-row">
          <div className="flex items-center gap-2 text-2xl font-bold tracking-[-0.015em] text-black md:gap-3">
            <PuttyLogo size={24} />
            <span>Play with Putty</span>
            <span className="rounded-full border border-black/10 bg-black/5 px-3.5 py-1 text-[9px] font-bold uppercase leading-none tracking-wider text-black/50">
              Experiment
            </span>
          </div>

          <div className="flex items-center gap-3 md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
            <img
              src={asset("google-labs-lockup.png")}
              alt="Google Labs"
              className="h-5 opacity-60 grayscale"
            />
          </div>

          <div className="flex items-center gap-8">
            <a
              href="https://policies.google.com/privacy?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg transition-colors hover:text-black"
            >
              Privacy
            </a>
            <a
              href="https://policies.google.com/terms?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg transition-colors hover:text-black"
            >
              Terms
            </a>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-gray-400 md:text-left">
          Independent study clone of labs.google/playwithputty. Not affiliated
          with or endorsed by Google.
        </p>
      </div>
    </footer>
  );
}
