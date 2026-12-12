import { useEffect, useState, type ReactElement } from "react";
import { PersonaIcon } from "../../../components/common/PersonaIcon";

const PEOPLE = [
  { name: "Szymon", color: "#4ade80", text: "add some sliders", left: "20%", top: "18%" },
  { name: "Amit", color: "#60a5fa", text: "making it bouncy", left: "52%", top: "44%" },
  { name: "Aaron", color: "#f87171", text: "more putty!", left: "30%", top: "70%" },
];

/**
 * Blue demo: three collaborators typing messages onto stacked blocks.
 * @returns The collaboration demo.
 */
export function CollabDemo(): ReactElement {
  const [typed, setTyped] = useState<string[]>(["", "", ""]);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      while (!cancelled) {
        setTyped(["", "", ""]);
        for (let person = 0; person < PEOPLE.length; person += 1) {
          setActive(person);
          const full = PEOPLE[person].text;
          for (let i = 0; i <= full.length; i += 1) {
            if (cancelled) {
              return;
            }
            const slice = full.slice(0, i);
            setTyped((prev) => {
              const next = [...prev];
              next[person] = slice;
              return next;
            });
            await new Promise((resolve) => setTimeout(resolve, 70));
          }
          await new Promise((resolve) => setTimeout(resolve, 800));
        }
        await new Promise((resolve) => setTimeout(resolve, 2000));
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-neutral-50 p-8">
      <div className="flex w-full flex-col items-center gap-6">
        {[0, 1, 2].map((block) => (
          <div
            key={block}
            className={`flex h-20 w-4/5 items-center rounded-2xl px-8 transition-all duration-700 ${
              active !== null && active === block
                ? "bg-[#f1f0ee] shadow-sm"
                : "bg-[#f1f0ee]/40"
            }`}
            style={{ transitionTimingFunction: "cubic-bezier(0.34,1.56,0.64,1)" }}
          >
            <div
              className={`h-3 rounded-full transition-all duration-1000 ${
                active === block ? "bg-neutral-300" : "bg-neutral-200"
              }`}
              style={{ width: `${40 + block * 10}%` }}
            />
          </div>
        ))}
      </div>

      {PEOPLE.map((person, index) => (
        <div
          key={person.name}
          className="pointer-events-none absolute animate-sine-float"
          style={{
            left: person.left,
            top: person.top,
            zIndex: active === index ? 50 : 10,
            animationDelay: `${index * 0.6}s`,
          }}
        >
          <PersonaIcon size={32} fill="black" stroke="white" strokeWidth={2.5} />
          <div
            className="absolute left-4 top-4 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold text-black shadow-sm"
            style={{
              backgroundColor: person.color,
              opacity: active === index || typed[index] ? 1 : 0.8,
            }}
          >
            {person.name}
            {typed[index] ? `: ${typed[index]}` : ""}
            {active === index && <span className="ml-0.5 animate-pulse font-normal">|</span>}
          </div>
        </div>
      ))}
    </div>
  );
}
