import { useEffect, useState, type ReactElement } from "react";
import { History, RotateCcw } from "lucide-react";

const ENTRIES = [
  { label: "Draft version", time: "2m ago" },
  { label: "Layout Update", time: "5m ago" },
  { label: "Design Update", time: "12m ago" },
  { label: "Initial commit", time: "1h ago" },
];

/**
 * Red demo: a rotating version-history ledger with an active row.
 * @returns The history demo.
 */
export function HistoryDemo(): ReactElement {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % ENTRIES.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#f87171] p-6">
      <div className="w-full max-w-[260px] space-y-2">
        <div className="mb-4 flex items-center gap-2 px-2">
          <History size={16} className="text-white/60" />
          <span className="text-xs font-bold uppercase tracking-widest text-white/60">
            Version History
          </span>
        </div>
        {ENTRIES.map((entry, index) => {
          const isActive = active === index;
          return (
            <div
              key={entry.label}
              className={`flex items-center gap-4 rounded-2xl p-3 transition-all duration-700 ${
                isActive ? "bg-white shadow-xl" : "bg-white/10 opacity-30"
              }`}
            >
              <div className="min-w-0 flex-1">
                <div
                  className={`truncate text-sm font-bold ${
                    isActive ? "text-neutral-900" : "text-white"
                  }`}
                >
                  {entry.label}
                </div>
                <div className={`text-[10px] ${isActive ? "text-neutral-400" : "text-white/40"}`}>
                  {entry.time}
                </div>
              </div>
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  isActive ? "bg-neutral-100 text-neutral-600" : "bg-white/10 text-white/40"
                }`}
              >
                <RotateCcw size={14} />
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute right-6 top-1/2 h-32 w-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/10">
        <div
          className="w-full rounded-full bg-white transition-all duration-700 ease-out"
          style={{ height: "25%", transform: `translateY(${active * 100}%)` }}
        />
      </div>
    </div>
  );
}
