import { useEffect, useRef, type ReactElement } from "react";
import type { Persona } from "../../types";
import { PersonaIcon } from "../../components/common/PersonaIcon";

const STARTING_PERSONAS: Persona[] = [
  { id: 1, x: 200, y: 150, vx: 0.2, vy: 0.2, color: "#4ade80", name: "Szymon" },
  { id: 4, x: 600, y: 200, vx: -0.2, vy: -0.2, color: "#f472b6", name: "Riley" },
  { id: 5, x: 500, y: 400, vx: 0.1, vy: -0.1, color: "#facc15", name: "Amit" },
];

const BOUNDS_PADDING = 80;
const VIEWPORT_HEIGHT = 800;

/**
 * Floating collaborator cursors that drift on their own and lean toward the
 * pointer with damped physics. Hidden below the md breakpoint.
 * @returns The animated persona layer.
 */
export function FloatingPersonas(): ReactElement {
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef<Persona[]>(STARTING_PERSONAS.map((persona) => ({ ...persona })));
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.innerWidth < 768) {
      return;
    }

    const handleMove = (event: MouseEvent) => {
      pointer.current = { x: event.clientX, y: event.clientY };
    };
    window.addEventListener("mousemove", handleMove);

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;

      state.current.forEach((persona, index) => {
        const pull = 3e-4 + index * 1e-4;
        const targetX = pointer.current.x + Math.sin(now / 1000 + index) * 20;
        const targetY = pointer.current.y + Math.cos(now / 1000 + index) * 20;

        let vx = persona.vx + (targetX - persona.x) * pull;
        let vy = persona.vy + (targetY - persona.y) * pull;
        vx = (vx + Math.sin(now / 500) * 0.01) * 0.97;
        vy = (vy + Math.cos(now / 700) * 0.01) * 0.97;

        let x = persona.x + vx * (delta * 60);
        let y = persona.y + vy * (delta * 60);

        if (x < BOUNDS_PADDING) {
          x = BOUNDS_PADDING;
          vx *= -0.4;
        }
        if (x > window.innerWidth - BOUNDS_PADDING) {
          x = window.innerWidth - BOUNDS_PADDING;
          vx *= -0.4;
        }
        if (y < BOUNDS_PADDING) {
          y = BOUNDS_PADDING;
          vy *= -0.4;
        }
        if (y > VIEWPORT_HEIGHT - BOUNDS_PADDING) {
          y = VIEWPORT_HEIGHT - BOUNDS_PADDING;
          vy *= -0.4;
        }

        state.current[index] = { ...persona, x, y, vx, vy };
        const node = nodes.current[index];
        if (node) {
          node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
      });

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
      {STARTING_PERSONAS.map((persona, index) => (
        <div
          key={persona.id}
          ref={(node) => {
            nodes.current[index] = node;
          }}
          className="absolute left-0 top-0 z-20"
          style={{ transform: `translate3d(${persona.x}px, ${persona.y}px, 0)` }}
        >
          <PersonaIcon size={38} fill="black" stroke="white" strokeWidth={2} />
          <div
            className="-mt-1 ml-6 whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-bold shadow-sm"
            style={{ backgroundColor: persona.color, color: "black" }}
          >
            {persona.name}
          </div>
        </div>
      ))}
    </div>
  );
}
