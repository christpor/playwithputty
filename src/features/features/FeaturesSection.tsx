import { useEffect, useRef, useState, type ReactElement } from "react";
import { RevealText } from "../../components/ui/RevealText";
import { CollabDemo } from "./demos/CollabDemo";
import { BlockBuilderDemo } from "./demos/BlockBuilderDemo";
import { HistoryDemo } from "./demos/HistoryDemo";

interface CardData {
  id: string;
  accent: string;
  title: string;
  description: string;
  demo: ReactElement;
}

const CARDS: CardData[] = [
  {
    id: "collab",
    accent: "#60a5fa",
    title: "Real-time collaboration",
    description:
      "Build together in real-time with instant sync and multi-player editing capabilities built-in.",
    demo: <CollabDemo />,
  },
  {
    id: "talk",
    accent: "#f472b6",
    title: "Talk to any element",
    description:
      "Interact directly with your UI. Select any component and give it instructions in natural language to change its behavior or look.",
    demo: <BlockBuilderDemo />,
  },
  {
    id: "history",
    accent: "#f87171",
    title: "Shared history and ledger",
    description:
      "History trails grow with your project, allowing anyone to travel back in time and understand every change.",
    demo: <HistoryDemo />,
  },
];

/**
 * Dark "Core Features" band with three live demo cards that rise into place as
 * the section scrolls into view.
 * @returns The features section.
 */
export function FeaturesSection(): ReactElement {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="prototypes"
      ref={ref}
      className="overflow-hidden bg-[#1f1f1f] px-8 pb-[138px] pt-[104px]"
    >
      <div className="mx-auto max-w-[1400px]">
        <h2 className="mb-24 flex flex-wrap justify-center gap-x-[0.2em] text-center text-7xl font-semibold tracking-tighter text-white">
          <RevealText text="Core Features" />
        </h2>

        <div className="grid gap-x-12 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card, index) => (
            <div
              key={card.id}
              className="transition-all duration-1000"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible
                  ? "translateY(0) scale(1)"
                  : `translateY(${100 + index * 40}px) scale(0.9)`,
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div
                className="relative mb-8 aspect-square overflow-hidden rounded-[40px] shadow-sm"
                style={{ backgroundColor: card.accent }}
              >
                <div className="absolute inset-0">{card.demo}</div>
              </div>
              <h3 className="mb-4 text-3xl font-medium text-white">{card.title}</h3>
              <p className="text-base font-light leading-relaxed text-[#faf9f7] opacity-70">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
