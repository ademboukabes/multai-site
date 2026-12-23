import { Features } from "./sections/Features";
import { Hero } from "./sections/Hero";
import { HowItWorks } from "./sections/HowItWorks";
import { Privacy } from "./sections/Privacy";
import { Stack } from "./sections/Stack";

export function App() {
  return (
    <div id="top">
      <Hero />
      <main>
        <Features />
        <HowItWorks />
        <Privacy />
        <Stack />
      </main>
    </div>
  );
}
