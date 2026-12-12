import { useCallback, useEffect, useRef, type ReactElement } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { Navbar } from "./components/common/Navbar";
import { Footer } from "./components/common/Footer";
import { Hero } from "./features/hero/Hero";
import { AboutSection } from "./features/about/AboutSection";
import { FeaturesSection } from "./features/features/FeaturesSection";

/**
 * Root composition. Mirrors the source layout: a sticky-shrinking hero, the
 * about band, the dark features band, and the footer, wrapped in Lenis smooth
 * scrolling.
 * @returns The full page.
 */
export default function App(): ReactElement {
  const heroWrapper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    let frame: number | null = null;
    const update = () => {
      frame = null;
      const node = heroWrapper.current;
      if (!node) {
        return;
      }
      const progress = Math.min(window.scrollY / window.innerHeight, 1);
      node.style.transform = `scale(${1 - progress * 0.4})`;
      node.style.opacity = `${1 - progress * 0.2}`;
    };
    const onScroll = () => {
      if (frame === null) {
        frame = requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  const scrollToAbout = useCallback(() => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div
      className="overflow-x-clip bg-[#faf9f7] text-[#1f1f1f] transition-colors duration-700"
      style={{ fontFamily: '"Google Sans", "Product Sans", system-ui, sans-serif' }}
    >
      <Navbar />
      <div className="relative">
        <div
          ref={heroWrapper}
          className="sticky top-0 flex h-[60vh] flex-col overflow-hidden md:h-screen"
          style={{ transformOrigin: "center center" }}
        >
          <Hero onAboutClick={scrollToAbout} />
        </div>
        <div id="about" className="relative z-30 bg-[#ECECEC]">
          <AboutSection />
        </div>
      </div>
      <div className="relative z-30 bg-[#1f1f1f]">
        <FeaturesSection />
      </div>
      <div className="relative z-30 bg-[#faf9f7]">
        <Footer />
      </div>
    </div>
  );
}
