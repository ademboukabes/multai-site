import { Icon } from "../brand/Icon";
import type { IconName } from "../brand/icons";

export type ButtonStyle = "primary" | "secondary" | "on-dark" | "outline-on-dark";

type Props = {
  variant: ButtonStyle;
  href: string;
  icon?: IconName;
  children: string;
};

export function Button({ variant, href, icon, children }: Props) {
  const external = href.startsWith("http");
  return (
    <a
      className={`button button--${variant}`}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {icon && <Icon name={icon} />}
      <span className="t-button">{children}</span>
    </a>
  );
}
