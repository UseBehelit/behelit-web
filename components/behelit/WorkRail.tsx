"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A horizontal rail of posters. Native scrolling with snap points does the
 * work (touch, trackpad, keyboard); a mouse can also drag it, and the arrows
 * step one poster at a time. A drag never triggers the link under it.
 */
export function WorkRail({
  children,
  label,
  previous,
  next,
  hint,
}: {
  children: ReactNode;
  label: string;
  previous: string;
  next: string;
  hint: string;
}) {
  const rail = useRef<HTMLOListElement>(null);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      setEdges({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 16), behavior: "smooth" });
  };

  return (
    <div className="rail">
      <ol
        ref={rail}
        className="rail-track"
        aria-label={label}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || !rail.current) return;
          drag.current = { active: true, moved: false, x: e.clientX, left: rail.current.scrollLeft };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.active || !rail.current) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 6) {
            d.moved = true;
            rail.current.classList.add("is-dragging");
          }
          if (d.moved) rail.current.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => {
          drag.current.active = false;
          rail.current?.classList.remove("is-dragging");
        }}
        onPointerLeave={() => {
          drag.current.active = false;
          rail.current?.classList.remove("is-dragging");
        }}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        onDragStart={(e) => e.preventDefault()}
      >
        {children}
      </ol>
      <div className="rail-controls">
        <span className="rail-hint" aria-hidden="true">
          ← {hint} →
        </span>
        <span className="rail-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${0.08 + progress * 0.92})` }} />
        </span>
        <span className="rail-buttons">
          <button type="button" onClick={() => step(-1)} disabled={edges.start} aria-label={previous}>
            ←
          </button>
          <button type="button" onClick={() => step(1)} disabled={edges.end} aria-label={next}>
            →
          </button>
        </span>
      </div>
    </div>
  );
}
