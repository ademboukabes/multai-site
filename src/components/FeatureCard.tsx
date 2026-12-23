import { Icon } from "../brand/Icon";
import type { IconName } from "../brand/icons";

export function FeatureCard({ icon, title, body }: { icon: IconName; title: string; body: string }) {
  return (
    <article className="feature-card">
      <span className="icon-tile">
        <Icon name={icon} color="var(--indigo)" />
      </span>
      <h3 className="t-h4">{title}</h3>
      <p className="t-small">{body}</p>
    </article>
  );
}
