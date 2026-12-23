import { Icon } from "../brand/Icon";
import type { IconName } from "../brand/icons";
import { Mascot } from "../brand/Mascot";
import { SectionHeader } from "../components/SectionHeader";

const PROMISES: [IconName, string, string][] = [
  ["calendar-days", "Matched only where you were", "Your face is compared only with the photos of the events you joined."],
  ["user-check", "Nothing goes out without you", "A group photo stays hidden until everyone in it has said yes."],
  ["trash-2", "Leave whenever you want", "Remove your face or delete your account yourself, from your profile."],
  ["server", "Your server, your data", "Self-hosted: photos and face data never leave the club’s server, and the face model runs on it."],
];

const CHIPS: [IconName, string, number, number][] = [
  ["shield-check", "Your consent first", 40, 60],
  ["lock", "Only your events", 300, 150],
  ["trash-2", "Delete any time", 64, 410],
];

export function Privacy() {
  return (
    <section id="privacy" className="section section--paper">
      <div className="privacy">
        <div className="privacy__copy">
          <SectionHeader
            align="start"
            overline="Privacy"
            title="Private by design, not by settings"
            subtitle="Faces are sensitive data. multAI is built so that members stay in control of theirs."
            width={560}
            subtitleWidth={560}
          />
          <ul className="promises">
            {PROMISES.map(([icon, title, body]) => (
              <li key={title}>
                <span className="promises__icon">
                  <Icon name={icon} size={20} color="var(--indigo)" />
                </span>
                <span className="promises__text">
                  <span className="t-strong">{title}</span>
                  <span className="t-small">{body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="privacy__art" aria-hidden="true">
          <svg className="privacy__ring" width="440" height="440" viewBox="0 0 440 440">
            <circle cx="220" cy="220" r="219" fill="none" stroke="rgb(255 255 255 / 0.7)" strokeWidth="2" strokeDasharray="6 10" />
          </svg>
          <span className="privacy__disc" />
          <Mascot scale={1.25} style={{ position: "absolute", left: 167.5, top: 160 }} />
          {CHIPS.map(([icon, label, left, top]) => (
            <span key={label} className="privacy__chip" style={{ left, top }}>
              <Icon name={icon} size={18} color="var(--indigo)" />
              <span className="t-strong">{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
