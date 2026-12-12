import type { ReactElement } from "react";
import { RevealText } from "../../components/ui/RevealText";

/**
 * About section: the product film in a framed embed, then a violet panel with
 * the project narrative revealed letter-by-letter on scroll.
 * @returns The about section.
 */
export function AboutSection(): ReactElement {
  return (
    <section className="bg-[#ECECEC]">
      <div className="mx-auto max-w-[1400px] px-8 py-[104px]">
        <div className="flex flex-col gap-12">
          <div className="relative flex w-full justify-center">
            <div className="relative aspect-video w-full overflow-hidden rounded-[16px] bg-neutral-200 shadow-2xl md:w-[80%]">
              <iframe
                src="https://www.youtube.com/embed/QEJhjQSdG-M"
                title="Play with Putty"
                className="relative z-30 h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-0 z-20 rounded-[16px] border-[8px] border-[#ECECEC] md:border-[12px]" />
            </div>
            <div className="absolute -right-10 -top-10 h-48 w-48 animate-pulse rounded-full bg-[#4ade80] opacity-50 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-64 w-64 animate-pulse rounded-full bg-[#60a5fa] opacity-50 blur-3xl delay-700" />
          </div>
        </div>
      </div>

      <div className="w-full bg-[#A695F4] px-8 pb-[112px] pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mx-auto mb-12 flex flex-wrap justify-center overflow-hidden text-center text-[44px] font-bold tracking-tight text-[#0B0B0B] md:text-[65px]">
            <RevealText text="About the Project" />
          </h2>
          <div className="flex flex-col gap-10">
            <p className="overflow-hidden text-xl font-medium leading-relaxed text-[#0B0B0B] md:text-2xl">
              <RevealText text="Play with Putty was designed to bring people together through frictionless, real-time, collaborative building." />
            </p>
            <p className="overflow-hidden text-xl font-medium leading-relaxed text-[#0B0B0B] md:text-2xl">
              <RevealText text="By providing an environment where AI enables people to build without breaking creative flow, Play with Putty explores how we might evolve our tools as models become faster, lighter, and more immediate." />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
