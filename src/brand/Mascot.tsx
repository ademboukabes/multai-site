import type { CSSProperties } from "react";

/** The multAI blob. Its natural size is 148 x 152. */
export function Mascot({ scale = 1, rotate = 0, style }: { scale?: number; rotate?: number; style?: CSSProperties }) {
  return (
    <img
      src="/mascot.svg"
      alt=""
      width={148 * scale}
      height={152 * scale}
      style={{ display: "block", transform: rotate ? `rotate(${rotate}deg)` : undefined, ...style }}
    />
  );
}
