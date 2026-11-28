"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";

export interface WorkItem {
  id: string;
  name: string;
  kind: string;
  platform: string;
  status: string;
  statusLabel: string;
  url: string;
  host: string;
  colors: { ground: string; ink: string; accent: string };
}

type Vars = CSSProperties & Record<"--p-ground" | "--p-ink" | "--p-accent", string>;
const vars = (i: WorkItem): Vars => ({ "--p-ground": i.colors.ground, "--p-ink": i.colors.ink, "--p-accent": i.colors.accent });
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Every product at once: a numbered list, and a stage that takes on the
 * product under the pointer or focus. All stages are server-rendered and
 * stacked; the client only moves `data-active`. Without JS the first one shows
 * and every row is still a plain link.
 */
export function WorkIndex({ items, label }: { items: WorkItem[]; label: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="work">
      <ol className="work-list" aria-label={label}>
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              className="work-row"
              href={item.url}
              style={vars(item)}
              data-active={i === active || undefined}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="work-no">{pad(i + 1)}</span>
              <Image className="work-row-icon" src={`/behelit/assets/apps/${item.id}.webp`} alt="" width={40} height={40} />
              <span className="work-name">{item.name}</span>
              <span className="work-kind">{item.kind}</span>
              <span className="work-status" data-status={item.status}>
                <span className="work-dot" aria-hidden="true" />
                <span className="work-status-label">{item.statusLabel}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>

      <div className="work-stage" aria-hidden="true">
        {items.map((item, i) => (
          <div key={item.id} className="stage" style={vars(item)} data-active={i === active || undefined}>
            <div className="stage-glow" />
            <div className="stage-top">
              <span>{pad(i + 1)} / {pad(items.length)}</span>
              <span>{item.platform}</span>
            </div>
            <Image
              className="stage-icon"
              src={`/behelit/assets/apps/${item.id}.webp`}
              alt=""
              width={168}
              height={168}
              priority={i === 0}
            />
            <div className="stage-foot">
              <p className="stage-name">{item.name}</p>
              <p className="stage-kind">{item.kind}</p>
              <p className="stage-meta">
                <span className="stage-status" data-status={item.status}>
                  <span className="work-dot" />
                  {item.statusLabel}
                </span>
                <span className="stage-host">{item.host} ↗</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
