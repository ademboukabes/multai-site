import { Mascot } from "../brand/Mascot";
import { Button } from "../components/Button";
import { links } from "../links";

const NUMBERS = [
  ["16", "contributors"],
  ["4", "apps, 1 repository"],
  ["3", "languages: Python, TypeScript, Dart"],
];

export function Contribute() {
  return (
    <section id="contribute" className="section section--white">
      <div className="contribute">
        <div className="contribute__glow" />
        <div className="contribute__copy">
          <p className="t-overline" style={{ color: "var(--lavender)" }}>
            Contribute
          </p>
          <h2 className="t-h1 contribute__title">
            Built by students.
            <br />
            Open to everyone.
          </h2>
          <p className="t-body-lg contribute__text">
            multAI is developed by members of Micro Club at USTHB, Algiers. Pick an issue, open a pull request, or bring
            multAI to your own club.
          </p>
          <div className="contribute__actions">
            <Button variant="on-dark" icon="git-pull-request" href={links.issues}>
              Browse issues
            </Button>
            <Button variant="outline-on-dark" icon="git-fork" href={links.fork}>
              Fork the repository
            </Button>
          </div>
          <dl className="contribute__numbers">
            {NUMBERS.map(([value, label]) => (
              <div key={label}>
                <dt className="t-h2">{value}</dt>
                <dd className="t-small">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Mascot scale={1.7} rotate={8} style={{ position: "relative", flex: "none" }} />
      </div>
    </section>
  );
}
