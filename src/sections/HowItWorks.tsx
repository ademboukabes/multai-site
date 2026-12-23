import { SectionHeader } from "../components/SectionHeader";
import { Step } from "../components/Step";

const STEPS = [
  ["01", "Sign in", "With your Micro Club account (MCID) or an e-mail and a password."],
  ["02", "Take three selfies", "Front, left and right, checked on the spot and turned into a face signature."],
  ["03", "Join an event", "Only the events you joined are searched for you. Never anyone else’s."],
  ["04", "Get your photos", "Photos of you alone arrive right away. Group photos arrive once everyone agrees."],
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--deep">
      <SectionHeader
        dark
        overline="How it works"
        title="From the event to your gallery in four steps"
        subtitle="No tagging, no scrolling through hundreds of photos. multAI does the looking for you."
        width={900}
        subtitleWidth={680}
      />
      <ol className="steps">
        {STEPS.map(([number, title, body]) => (
          <Step key={number} number={number} title={title} body={body} />
        ))}
      </ol>
    </section>
  );
}
