"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01ABCDEFXZ";

/**
 * Texto que "decifra" na entrada: caracteres aleatórios que se resolvem da
 * esquerda para a direita. O texto final já vai no HTML (SEO e leitores de
 * tela leem a cópia sr-only), e com reduced-motion nada anima.
 */
export function ScrambleText({
  text,
  duration = 900,
  className,
}: {
  text: string;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = React.useState(text);

  React.useEffect(() => {
    if (reduce) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const solved = Math.floor(progress * text.length);
      let out = text.slice(0, solved);
      for (let i = solved; i < text.length; i++) {
        out +=
          text[i] === " "
            ? " "
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setDisplay(out);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [text, duration, reduce]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{display}</span>
    </span>
  );
}
