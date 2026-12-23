import { Icon } from "../brand/Icon";
import { Logo } from "../brand/Logo";
import { CLUB, links } from "../links";

const COLUMNS: [string, [string, string][]][] = [
  ["Project", [["GitHub", links.repo], ["Issues", links.issues], ["Pull requests", links.pulls], ["Releases", links.releases]]],
  ["Docs", [["Backend", links.docs.backend], ["Member app", links.docs.pwa], ["Staff dashboard", links.docs.dashboard], ["Deployment", links.docs.deploy]]],
  ["Club", [["Micro Club USTHB", CLUB], ["Events", CLUB], ["Contact", CLUB]]],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <Logo tone="dark" height={32} />
          <p className="t-body">Event photos, found by face, shared with consent.</p>
        </div>
        {COLUMNS.map(([title, items]) => (
          <div key={title} className="footer__column">
            <p className="t-strong">{title}</p>
            <ul>
              {items.map(([label, href]) => (
                <li key={label}>
                  <a className="t-small" href={href} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <hr className="footer__line" />
      <div className="footer__bottom">
        <p className="t-small">© 2026 Micro Club USTHB · Open source on GitHub</p>
        <a className="footer__repo t-small" href={links.repo} target="_blank" rel="noreferrer">
          <Icon name="github" size={18} />
          MicroClub-USTHB/multAI
        </a>
      </div>
    </footer>
  );
}
