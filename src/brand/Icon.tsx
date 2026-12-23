import type { CSSProperties } from "react";
import { ICONS, type IconName } from "./icons";

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
};

/** A Lucide icon. The stroke scales with the size, as in the Figma file. */
export function Icon({ name, size = 24, color = "currentColor", className, style }: Props) {
  return (
    <svg
      className={className}
      style={{ color, flex: "none", ...style }}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  );
}
