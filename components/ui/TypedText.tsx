"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type TypedTextProps = {
  strings: string[];
  typeSpeed?: number;
  backSpeed?: number;
  backDelay?: number;
  className?: string;
  cursorClassName?: string;
};

export function TypedText({
  strings,
  typeSpeed = 40,
  backSpeed = 20,
  backDelay = 2400,
  className,
  cursorClassName,
}: TypedTextProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(strings[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion || strings.length === 0) {
      setText(strings[0] ?? "");
      return;
    }

    const current = strings[index % strings.length] ?? "";
    const doneTyping = !deleting && text === current;
    const doneDeleting = deleting && text === "";

    let delay = deleting ? backSpeed : typeSpeed;
    if (doneTyping) delay = backDelay;
    if (doneDeleting) delay = typeSpeed;

    const timer = window.setTimeout(() => {
      if (doneTyping) {
        setDeleting(true);
        return;
      }
      if (doneDeleting) {
        setDeleting(false);
        setIndex((i) => (i + 1) % strings.length);
        return;
      }
      const nextLen = text.length + (deleting ? -1 : 1);
      setText(current.slice(0, nextLen));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    text,
    deleting,
    index,
    strings,
    typeSpeed,
    backSpeed,
    backDelay,
    reduceMotion,
  ]);

  return (
    <span className={cn("inline", className)}>
      {text}
      <span
        aria-hidden
        className={cn(
          "ml-1 inline-block h-[0.85em] w-[2px] translate-y-[0.08em] bg-current align-middle animate-et-blink",
          cursorClassName
        )}
      />
    </span>
  );
}
