"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const AVATARS = [
  { src: "/me.png",     alt: "Matt",   size: 160, spd: 2.1 },
  { src: "/jensen.jpg", alt: "Jensen", size: 148, spd: 2.7 },
  { src: "/altman.jpg", alt: "Sam",    size: 155, spd: 1.8 },
  { src: "/dario.jpg",  alt: "Dario",  size: 142, spd: 2.4 },
];

type Ball = {
  x: number; y: number; vx: number; vy: number;
  squishDir: "none" | "h" | "v";
  squishUntil: number;
};

export default function BouncingAvatars() {
  const containerRef = useRef<HTMLDivElement>(null);
  const outerRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef       = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const { width: W, height: H } = container.getBoundingClientRect();

    const balls: Ball[] = AVATARS.map(a => ({
      x:  40 + Math.random() * Math.max(W - a.size - 80, 10),
      y:  40 + Math.random() * Math.max(H - a.size - 80, 10),
      vx: (0.6 + Math.random()) * a.spd * (Math.random() > 0.5 ? 1 : -1),
      vy: (0.6 + Math.random()) * a.spd * (Math.random() > 0.5 ? 1 : -1),
      squishDir:   "none",
      squishUntil: 0,
    }));

    function tick() {
      const { width: w, height: h } = container!.getBoundingClientRect();
      const now = performance.now();

      balls.forEach((b, i) => {
        const size = AVATARS[i].size;

        b.x += b.vx;
        b.y += b.vy;

        let bounced: "none" | "h" | "v" = "none";
        if (b.x <= 0)       { b.vx =  Math.abs(b.vx); b.x = 0;        bounced = "h"; }
        if (b.x+size >= w)  { b.vx = -Math.abs(b.vx); b.x = w - size; bounced = "h"; }
        if (b.y <= 0)       { b.vy =  Math.abs(b.vy); b.y = 0;        bounced = "v"; }
        if (b.y+size >= h)  { b.vy = -Math.abs(b.vy); b.y = h - size; bounced = "v"; }

        if (bounced !== "none") {
          b.squishDir   = bounced;
          b.squishUntil = now + 200;
        }

        const outerEl = outerRefs.current[i];
        const innerEl = innerRefs.current[i];

        if (outerEl) outerEl.style.transform = `translate(${b.x}px, ${b.y}px)`;

        if (innerEl) {
          const squishing = now < b.squishUntil;
          innerEl.style.transform = !squishing
            ? "scale(1)"
            : b.squishDir === "h"
            ? "scaleX(0.68) scaleY(1.32)"
            : "scaleX(1.32) scaleY(0.68)";
        }
      });

      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div ref={containerRef} style={{ position: "relative", width: "100%", height: "100%" }}>
      {AVATARS.map((avatar, i) => (
        <div
          key={avatar.src}
          ref={el => { outerRefs.current[i] = el; }}
          style={{ position: "absolute", top: 0, left: 0, willChange: "transform" }}
        >
          <div
            ref={el => { innerRefs.current[i] = el; }}
            style={{
              width:        avatar.size,
              height:       avatar.size,
              borderRadius: "50%",
              overflow:     "hidden",
              border:       "3px solid rgba(0,0,0,0.1)",
              boxShadow:    "0 8px 28px rgba(0,0,0,0.2), 0 2px 8px rgba(0,0,0,0.1)",
              transition:   "transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)",
              willChange:   "transform",
            }}
          >
            <Image
              src={avatar.src}
              alt={avatar.alt}
              fill
              sizes="200px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
