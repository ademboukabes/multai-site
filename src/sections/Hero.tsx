import { Icon } from "../brand/Icon";
import type { IconName } from "../brand/icons";
import { Logo } from "../brand/Logo";
import { Mascot } from "../brand/Mascot";
import { Button } from "../components/Button";
import { Pill } from "../components/Pill";
import { links } from "../links";

const NAV = [
  ["Features", "#features"],
  ["How it works", "#how-it-works"],
  ["Privacy", "#privacy"],
  ["Stack", "#stack"],
  ["Self-host", "#self-host"],
  ["Contribute", "#contribute"],
] as const;

const PROOF: [IconName, string][] = [
  ["images", "Face matching per event"],
  ["shield-check", "Consent for group photos"],
  ["container", "Self-hostable"],
];

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow hero__glow--a" />
      <div className="hero__glow hero__glow--b" />

      <nav className="nav" aria-label="Main">
        <a href="#top" aria-label="multAI home">
          <Logo tone="dark" height={32} />
        </a>
        <ul className="nav__links">
          {NAV.map(([label, href]) => (
            <li key={href}>
              <a className="t-strong" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <Button variant="outline-on-dark" icon="star" href={links.repo}>
          Star on GitHub
        </Button>
      </nav>

      <div className="hero__content">
        <div className="hero__copy">
          <Pill>Open source · Made by Micro Club USTHB</Pill>
          <h1 className="t-display hero__title">
            Find yourself
            <br />
            in every photo.
          </h1>
          <p className="t-body-lg hero__subtitle">
            multAI is the open source event photo platform of Micro Club USTHB. Take three selfies once: face
            recognition finds you in the photos of the events you joined, and a group photo goes out only when the
            people in it agree.
          </p>
          <div className="hero__actions">
            <Button variant="on-dark" icon="github" href={links.repo}>
              View on GitHub
            </Button>
            <Button variant="outline-on-dark" icon="arrow-right" href={links.app}>
              Try the app
            </Button>
          </div>
          <ul className="hero__proof">
            {PROOF.map(([icon, label]) => (
              <li key={label}>
                <Icon name={icon} size={18} color="var(--lavender)" />
                <span className="t-small">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <ProductVisual />
      </div>
    </section>
  );
}

// Placeholder tiles stand in for real photos: the site never shows a member.
const TONES = ["#0006B1", "#D9DDFF", "#8E94E8", "#000350", "#0092B8", "#E6E9FF"];
const TILES = Array.from({ length: 12 }, (_, k) => [TONES[k % 6], TONES[(k + 2) % 6]]);

function ProductVisual() {
  return (
    <div className="visual" aria-hidden="true">
      <div className="phone">
        <div className="phone__header">
          <p className="t-overline" style={{ color: "var(--indigo)" }}>
            Ideathon 2026
          </p>
          <p className="t-h3" style={{ color: "var(--navy)" }}>
            Your photos
          </p>
        </div>
        <div className="phone__tabs">
          {["All", "Favorites", "Albums"].map((tab, i) => (
            <span key={tab} className={`phone__tab t-small${i === 0 ? " phone__tab--on" : ""}`}>
              {tab}
            </span>
          ))}
        </div>
        <div className="phone__gallery">
          {TILES.map(([a, b], i) => (
            <span key={i} style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} />
          ))}
        </div>
      </div>

      <div className="float-card notification">
        <span className="notification__icon">
          <Icon name="bell" size={20} color="var(--indigo)" />
        </span>
        <span className="notification__text">
          <span className="t-strong" style={{ color: "var(--navy)" }}>
            We found you in 12 photos
          </span>
          <span className="t-small" style={{ color: "var(--muted-foreground)" }}>
            Ideathon 2026 · just now
          </span>
        </span>
      </div>

      <div className="float-card approval">
        <p className="t-overline" style={{ color: "var(--muted-foreground)" }}>
          Group photo
        </p>
        <span className="approval__people">
          {["var(--indigo)", "var(--periwinkle)", "var(--lavender)", "var(--secondary)"].map((c) => (
            <span key={c} style={{ background: c }} />
          ))}
        </span>
        <span className="approval__status">
          <Icon name="circle-check" size={18} color="var(--success)" />
          <span className="t-strong" style={{ color: "var(--navy)" }}>
            3 of 4 accepted
          </span>
        </span>
      </div>

      <Mascot scale={0.78} rotate={-8} style={{ position: "absolute", left: 24, top: 140 }} />
    </div>
  );
}
