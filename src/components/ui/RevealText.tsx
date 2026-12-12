import { useEffect, useRef, useState, type ReactElement } from "react";

export interface RevealTextProps {
  /** Text revealed letter-by-letter. */
  text: string;
  /** Wrapper classes. */
  className?: string;
}

/**
 * Splits text into letters that fade and rise into place with a stagger once
 * they enter the viewport (the source's scroll-driven letter reveal).
 * @param props - Text and wrapper styling.
 * @returns The animated text.
 */
export function RevealText({ text, className = "" }: RevealTextProps): ReactElement {
  const ref = useRef<HTMLSpanElement>(null);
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
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  let counter = 0;
  return (
    <span ref={ref} className={className}>
      {text.split(" ").map((word, wordIndex) => {
        const chars = word.split("").map((char) => {
          const index = counter++;
          return (
            <span
              key={`${wordIndex}-${index}`}
              className="inline-block transition-all duration-700"
              style={{
                transform: visible ? "translateY(0)" : "translateY(20px)",
                opacity: visible ? 1 : 0,
                transitionDelay: `${index * 6}ms`,
                transitionTimingFunction: "cubic-bezier(0.2, 0, 0.1, 1)",
              }}
            >
              {char}
            </span>
          );
        });
        return (
          <span key={`w-${wordIndex}`} className="inline-block whitespace-nowrap">
            {chars}
            {wordIndex < text.split(" ").length - 1 ? "\u00A0" : null}
          </span>
        );
      })}
    </span>
  );
}
