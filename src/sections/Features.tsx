import type { IconName } from "../brand/icons";
import { FeatureCard } from "../components/FeatureCard";
import { SectionHeader } from "../components/SectionHeader";

const FEATURES: [IconName, string, string][] = [
  ["scan-face", "Find yourself in seconds", "Take three selfies once. multAI finds you in every photo of the events you joined."],
  ["users", "Group photos, with consent", "A photo with several members waits until each of them accepts. One refusal sends it to the team."],
  ["eye-off", "Not you? One tap", "Wrongly matched? Say so: the photo leaves your gallery and goes to whoever it really is."],
  ["images", "Favorites and albums", "Keep the shots you love, sort them into albums and download them in full quality."],
  ["bell", "Notified, not spammed", "One notification when you are found in an event, not one per photo."],
  ["cloud-download", "Import from Google Drive", "Organisers import whole Drive folders. Workers analyse every photo in the background."],
];

export function Features() {
  return (
    <section id="features" className="section section--white">
      <SectionHeader
        overline="Features"
        title="Everything a club needs after an event"
        subtitle="From the first selfie to the last group photo, multAI handles the matching, the consent and the sharing."
      />
      <div className="feature-grid">
        {FEATURES.map(([icon, title, body]) => (
          <FeatureCard key={title} icon={icon} title={title} body={body} />
        ))}
      </div>
    </section>
  );
}
