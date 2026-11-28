"use client";

import { useEffect, useRef } from "react";
import { MARK_CLIP_ID } from "./Mark";
import { markViewBox } from "./mark-path";

const [X, Y, W, H] = markViewBox.split(" ").map(Number);

/**
 * The hero's golden egg, cast as metal. At rest it floats while a band of
 * light passes over it now and then. Under a pointer it turns toward the
 * cursor, its highlight follows the cursor and the hero's glow leans after it.
 * The pointer is read from the whole hero, so the mark answers before it is
 * touched. Motion is eased each frame and stops when the pointer settles.
 */
export function HeroMark() {
  const root = useRef<HTMLDivElement>(null);
  const light = useRef<SVGRadialGradientElement>(null);

  useEffect(() => {
    const el = root.current;
    const hero = el?.closest<HTMLElement>(".hero");
    if (!el || !hero) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const still = matchMedia("(prefers-reduced-motion: reduce)");

    const target = { x: 0, y: 0, near: 0 };
    const now = { x: 0, y: 0, near: 0 };
    let frame = 0;

    const paint = () => {
      const k = 0.08;
      now.x += (target.x - now.x) * k;
      now.y += (target.y - now.y) * k;
      now.near += (target.near - now.near) * k;
      hero.style.setProperty("--mx", now.x.toFixed(4));
      hero.style.setProperty("--my", now.y.toFixed(4));
      hero.style.setProperty("--near", now.near.toFixed(4));
      light.current?.setAttribute("cx", String(0.5 + now.x * 0.35));
      light.current?.setAttribute("cy", String(0.42 + now.y * 0.3));
      const settled =
        Math.abs(target.x - now.x) < 0.001 && Math.abs(target.y - now.y) < 0.001 && Math.abs(target.near - now.near) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(paint);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const move = (e: PointerEvent) => {
      if (!fine.matches || still.matches || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const reach = Math.max(r.width, r.height) * 1.6;
      const dx = (e.clientX - cx) / reach;
      const dy = (e.clientY - cy) / reach;
      target.x = Math.max(-1, Math.min(1, dx));
      target.y = Math.max(-1, Math.min(1, dy));
      target.near = Math.max(0, 1 - Math.hypot(dx, dy) / 1.4);
      wake();
    };
    const leave = () => {
      target.x = target.y = target.near = 0;
      wake();
    };

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={root} className="hero-mark">
      <div className="hero-mark-tilt">
        <svg viewBox={markViewBox} aria-hidden="true" focusable="false">
          <defs>
            <radialGradient ref={light} id="hero-mark-light" cx="0.5" cy="0.42" r="0.75">
              <stop offset="0" stopColor="#fff1c9" />
              <stop offset="0.35" stopColor="#efcb7b" />
              <stop offset="0.8" stopColor="#d9ad55" />
              <stop offset="1" stopColor="#b98a3a" />
            </radialGradient>
            <linearGradient id="hero-mark-sheen" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff8e4" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff8e4" stopOpacity="0.85" />
              <stop offset="1" stopColor="#fff8e4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g clipPath={`url(#${MARK_CLIP_ID})`}>
            <rect x={X} y={Y} width={W} height={H} fill="url(#hero-mark-light)" />
            <rect
              className="hero-mark-sheen"
              x={X - W * 0.5}
              y={Y - H * 0.2}
              width={W * 0.28}
              height={H * 1.4}
              fill="url(#hero-mark-sheen)"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
