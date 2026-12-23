import type { CSSProperties } from "react";

/** The multAI blob. Its natural size is 148 x 152. */
type Props = { scale?: number; rotate?: number; className?: string; style?: CSSProperties };

export function Mascot({ scale = 1, rotate = 0, className, style }: Props) {
  return (
    <img
      src="/mascot.svg"
      alt=""
      className={className}
      width={148 * scale}
      height={152 * scale}
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined, ...style }}
    />
  );
}
