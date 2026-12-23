import { Fragment } from "react";
import { Icon } from "../brand/Icon";
import type { IconName } from "../brand/icons";
import { SectionHeader } from "../components/SectionHeader";
import { TechChip } from "../components/TechChip";

const APPS: [IconName, string, string, string[]][] = [
  ["smartphone", "Member app", "pwa/", ["React 19", "TanStack Router", "Vite", "Tailwind CSS"]],
  ["users", "Staff dashboard", "frontend/", ["React", "TanStack Start", "Vite"]],
  ["server", "API & workers", "backend/", ["Python 3.12", "FastAPI", "PostgreSQL", "pgvector", "Redis", "NATS", "MinIO"]],
  ["sparkles", "Face recognition", "backend/", ["InsightFace", "ONNX Runtime"]],
];

type Box = { title: string; lines: string[]; highlight?: boolean };

const FLOW: { boxes: Box[]; narrow?: boolean }[] = [
  {
    boxes: [
      { title: "Member PWA", lines: ["multai.microclub.info/app"] },
      { title: "Staff dashboard", lines: ["Events, imports, reviews"] },
      { title: "Mobile app", lines: ["Flutter"] },
    ],
  },
  { narrow: true, boxes: [{ title: "FastAPI", lines: ["Auth, events, photos,", "approvals, privacy"], highlight: true }] },
  {
    boxes: [
      { title: "PostgreSQL + pgvector", lines: ["Members, photos, face vectors"] },
      { title: "MinIO", lines: ["Original photos and variants"] },
      { title: "Redis", lines: ["Sessions, rate limits"] },
    ],
  },
  { narrow: true, boxes: [{ title: "NATS JetStream", lines: ["Jobs and events"] }] },
  {
    boxes: [
      { title: "Photo worker", lines: ["InsightFace: detect, embed, match"], highlight: true },
      { title: "Other workers", lines: ["Drive import, e-mail, notifications"] },
    ],
  },
];

function Arrow() {
  return (
    <svg className="arch__arrow" width="48" height="12" viewBox="0 0 48 12" fill="none" aria-hidden="true">
      <path d="M1 6h46M6 1 1 6l5 5M42 1l5 5-5 5" stroke="var(--periwinkle)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Stack() {
  return (
    <section id="stack" className="section section--white">
      <SectionHeader
        overline="Under the hood"
        title="A modern, boring-in-the-good-way stack"
        subtitle="One monorepo, four apps. Every part is documented, tested in CI and runs with Docker."
      />

      <div className="stack-columns">
        {APPS.map(([icon, title, folder, items]) => (
          <div key={title} className="stack-column">
            <div className="stack-column__title">
              <Icon name={icon} size={20} color="var(--indigo)" />
              <h3 className="t-h4">{title}</h3>
            </div>
            <p className="t-code stack-column__folder">{folder}</p>
            <ul className="stack-column__chips">
              {items.map((item) => (
                <TechChip key={item}>{item}</TechChip>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <figure className="arch">
        <figcaption className="t-h4">How the pieces talk</figcaption>
        <div className="arch__flow">
          {FLOW.map((group, i) => (
            <Fragment key={i}>
              {i > 0 && <Arrow />}
              <div className={`arch__group${group.narrow ? " arch__group--narrow" : ""}`}>
                {group.boxes.map((box) => (
                  <div key={box.title} className={`arch__box${box.highlight ? " arch__box--highlight" : ""}`}>
                    <span className="t-strong">{box.title}</span>
                    {box.lines.map((line) => (
                      <span key={line} className="t-small">
                        {line}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </Fragment>
          ))}
        </div>
      </figure>
    </section>
  );
}
