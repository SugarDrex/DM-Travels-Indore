"use client";

import { useEffect, useState } from "react";

// Types and erases phrases in a loop. Shows the first phrase still when the visitor prefers reduced motion.
export default function TypingText({
  phrases,
  className = "",
}: {
  phrases: string[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const full = phrases[index];
    const finished = !deleting && text === full;
    const cleared = deleting && text === "";
    const delay = finished ? 1800 : deleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (finished) {
        setDeleting(true);
      } else if (cleared) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        setText(full.slice(0, deleting ? text.length - 1 : text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases, reduceMotion]);

  const shown = reduceMotion ? phrases[0] : text;

  return (
    <span className={className}>
      {shown}
      {!reduceMotion && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[0.9em] w-[2px] translate-y-[0.1em] animate-pulse bg-gold"
        />
      )}
    </span>
  );
}
