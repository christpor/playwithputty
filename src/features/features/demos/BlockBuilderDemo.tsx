import { useEffect, useState, type ReactElement } from "react";
import { Plus } from "lucide-react";
import { PersonaIcon } from "../../../components/common/PersonaIcon";

type Phase = 0 | 1 | 2;

/**
 * Pink demo: a persona edits a card block-by-block while typing natural
 * language instructions ("add another block", "make that bigger").
 * @returns The block-builder demo.
 */
export function BlockBuilderDemo(): ReactElement {
  const [phase, setPhase] = useState<Phase>(0);
  const [bubble, setBubble] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    let cancelled = false;
    const type = async (value: string) => {
      for (let i = 0; i <= value.length; i += 1) {
        if (cancelled) {
          return;
        }
        setText(value.slice(0, i));
        await new Promise((resolve) => setTimeout(resolve, 45));
      }
    };
    const run = async () => {
      while (!cancelled) {
        setBubble(false);
        setText("");
        setPhase(0);
        await new Promise((resolve) => setTimeout(resolve, 900));
        setBubble(true);
        await type("add another block");
        await new Promise((resolve) => setTimeout(resolve, 400));
        setBubble(false);
        setPhase(1);
        await new Promise((resolve) => setTimeout(resolve, 700));
        setPhase(2);
        await new Promise((resolve) => setTimeout(resolve, 600));
        setBubble(true);
        await type("make that bigger");
        await new Promise((resolve) => setTimeout(resolve, 1600));
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#f472b6] p-8">
      <div className="relative flex h-80 w-64 flex-col gap-4 rounded-[32px] border border-neutral-100 bg-[#f1f0ee] p-6">
        <div className="flex h-24 gap-2">
          <div
            className={`relative flex-1 rounded-2xl transition-all duration-500 ${
              phase === 0 ? "scale-105 bg-pink-100/50" : "bg-white"
            }`}
          >
            {phase === 0 && (
              <div className="absolute inset-0 animate-[pulse_2s_infinite] rounded-2xl border-2 border-dashed border-pink-400" />
            )}
            <div className="p-4">
              <Plus size={24} className={phase === 0 ? "text-pink-500" : "text-neutral-200"} />
            </div>
          </div>
          {phase === 2 && (
            <div className="animate-pop-in flex flex-1 items-center justify-center rounded-2xl border border-neutral-50 bg-white shadow-sm">
              <div className="h-8 w-8 rounded-lg bg-neutral-50" />
            </div>
          )}
        </div>

        <div
          className={`relative flex h-10 items-center rounded-xl px-4 transition-all duration-500 ${
            phase === 1 ? "scale-105 bg-green-100/50" : "bg-white"
          }`}
        >
          {phase === 1 && (
            <div className="absolute inset-0 animate-[pulse_2s_infinite] rounded-xl border-2 border-dashed border-green-400" />
          )}
          <div className={`h-2 w-24 rounded-full ${phase === 1 ? "bg-green-400" : "bg-neutral-100"}`} />
        </div>

        <div
          className={`relative mt-auto flex items-center justify-center rounded-2xl transition-all duration-700 ${
            phase === 2 ? "bg-blue-100/50" : "bg-white"
          }`}
          style={{
            height: phase === 2 ? "84px" : "64px",
            transform: phase === 2 ? "scale(1.05)" : "scale(1)",
          }}
        >
          {phase === 2 && (
            <div className="absolute inset-0 animate-[pulse_2s_infinite] rounded-2xl border-2 border-dashed border-blue-400" />
          )}
          <div
            className={`rounded-full transition-all duration-700 ${phase === 2 ? "bg-blue-500" : "bg-neutral-100"}`}
            style={{
              width: phase === 2 ? "120px" : "64px",
              height: phase === 2 ? "16px" : "12px",
            }}
          />
        </div>

        <div
          className="absolute z-20 transition-all duration-500"
          style={{
            left: phase === 0 ? "40%" : phase === 1 ? "55%" : "50%",
            top: phase === 0 ? "18%" : phase === 1 ? "43%" : "70%",
            transitionTimingFunction: "cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          <PersonaIcon
            size={32}
            fill="black"
            stroke="white"
            strokeWidth={2}
            className="rotate-[15deg] drop-shadow-lg"
          />
          <div
            className={`absolute -top-12 left-1/2 origin-bottom -translate-x-1/2 transition-all duration-500 ${
              bubble ? "scale-100 opacity-100" : "scale-0 opacity-0"
            }`}
          >
            <div className="flex min-w-[160px] items-center justify-center rounded-[28px] bg-[#1f1f1f] p-4 text-white shadow-2xl">
              <p className="text-sm font-medium leading-snug">
                {text}
                <span className="animate-pulse">|</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
