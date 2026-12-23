import { Icon } from "../brand/Icon";
import { SectionHeader } from "../components/SectionHeader";
import { REPO } from "../links";

const POINTS = [
  "Docker Compose for every service",
  "Database migrations with Alembic",
  "CI on every pull request: lint, types, tests",
  "Images published to GitHub Container Registry",
];

type Line = { kind: "comment" | "command" | "output" | "blank"; text?: string };

const LINES: Line[] = [
  { kind: "comment", text: "# API, workers and their services" },
  { kind: "command", text: `git clone ${REPO}.git` },
  { kind: "command", text: "cd multAI/backend && docker compose up -d" },
  { kind: "command", text: "uv sync && uv run alembic upgrade head" },
  { kind: "blank" },
  { kind: "comment", text: "# The member app" },
  { kind: "command", text: "cd ../pwa && npm install && npm run dev" },
  { kind: "output", text: "➜  Local: http://localhost:5173/app/" },
];

export function SelfHost() {
  return (
    <section id="self-host" className="section section--paper">
      <div className="self-host">
        <div className="self-host__copy">
          <SectionHeader
            align="start"
            overline="Self-host"
            title="Run it for your own event"
            subtitle="Clone the repository and start the whole stack locally in a few minutes. The production setup, Docker Compose behind Caddy with automatic updates, is in deploy/."
            width={520}
          />
          <ul className="self-host__points">
            {POINTS.map((point) => (
              <li key={point}>
                <Icon name="circle-check" size={20} color="var(--indigo)" />
                <span className="t-body">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="terminal">
          <div className="terminal__bar">
            <span style={{ background: "#FF5E57" }} />
            <span style={{ background: "#FFBD2E" }} />
            <span style={{ background: "#29CA40" }} />
            <span className="t-small terminal__title">Run it locally</span>
          </div>
          <pre className="terminal__body t-code">
            {LINES.map((line, i) => (
              <span key={i} className={`terminal__line terminal__line--${line.kind}`}>
                {line.kind === "command" && <span className="terminal__prompt">$</span>}
                {line.kind === "command" ? <span>{line.text}</span> : line.text ?? " "}
              </span>
            ))}
          </pre>
        </div>
      </div>
    </section>
  );
}
