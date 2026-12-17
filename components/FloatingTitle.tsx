"use client";

import { useEffect, useRef, useState } from "react";

const COLORS = ["#f0efe8", "#ff3d2e", "#f0efe8", "#ffb347", "#f0efe8", "#ff3d2e"];

export default function FloatingTitle({ text }: { text: string }) {
  const [pos, setPos] = useState({ x: 120, y: 140 });
  const [colorIdx, setColorIdx] = useState(0);
  const posRef = useRef({ x: 120, y: 140 });
  const velRef = useRef({ dx: 1.6, dy: 1.1 });
  const elemRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const tick = () => {
      const el = elemRef.current;
      if (!el) { rafRef.current = requestAnimationFrame(tick); return; }

      const parent = el.parentElement!;
      const pw = parent.clientWidth;
      const ph = parent.clientHeight;
      const ew = el.offsetWidth;
      const eh = el.offsetHeight;

      let { x, y } = posRef.current;
      let { dx, dy } = velRef.current;
      let bounced = false;

      x += dx;
      y += dy;

      if (x + ew >= pw) { x = pw - ew; dx = -Math.abs(dx); bounced = true; }
      if (x <= 0)        { x = 0;       dx =  Math.abs(dx); bounced = true; }
      if (y + eh >= ph)  { y = ph - eh; dy = -Math.abs(dy); bounced = true; }
      if (y <= 0)        { y = 0;       dy =  Math.abs(dy); bounced = true; }

      posRef.current = { x, y };
      velRef.current = { dx, dy };

      if (bounced) setColorIdx((c) => (c + 1) % COLORS.length);
      setPos({ x, y });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      ref={elemRef}
      aria-hidden
      style={{
        position: "absolute",
        left: pos.x,
        top: pos.y,
        color: COLORS[colorIdx],
        fontFamily: "var(--font-display)",
        fontSize: "clamp(4rem, 10vw, 11rem)",
        fontWeight: 400,
        letterSpacing: "-0.03em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        userSelect: "none",
        pointerEvents: "none",
        transition: "color 0.25s ease",
      }}
    >
      {text}
    </div>
  );
}
