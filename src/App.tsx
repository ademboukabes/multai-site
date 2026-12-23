import { Features } from "./sections/Features";
import { Hero } from "./sections/Hero";
import { HowItWorks } from "./sections/HowItWorks";
import { Privacy } from "./sections/Privacy";

export function App() {
  return (
    <div id="top">
      <Hero />
      <main>
        <Features />
        <HowItWorks />
        <Privacy />
      </main>
    </div>
  );
}
