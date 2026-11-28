import { markGold, markPath, markViewBox } from "./mark-path";

const SYMBOL_ID = "behelit-mark";
/** The mark's outline as a clip path, in the mark's own viewBox units. */
export const MARK_CLIP_ID = "behelit-mark-clip";

/**
 * Defines the mark once per page; every <Mark> references it, so its path is
 * not repeated in the HTML. Render inside <body> of any layout that uses Mark.
 */
export function MarkDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <path id={`${SYMBOL_ID}-path`} fillRule="evenodd" clipRule="evenodd" d={markPath} />
      </defs>
      <symbol id={SYMBOL_ID} viewBox={markViewBox}>
        <use href={`#${SYMBOL_ID}-path`} />
      </symbol>
      <clipPath id={MARK_CLIP_ID}>
        <use href={`#${SYMBOL_ID}-path`} />
      </clipPath>
    </svg>
  );
}

/** The Behelit golden egg. `size` is the height; the mark is taller than wide. */
export function Mark({ size = 20, color = markGold, title }: { size?: number; color?: string; title?: string }) {
  const [, , w, h] = markViewBox.split(" ").map(Number);
  return (
    <svg
      width={Math.round((size * w) / h)}
      height={size}
      viewBox={`0 0 ${w} ${h}`}
      fill={color}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <use href={`#${SYMBOL_ID}`} width={w} height={h} />
    </svg>
  );
}
