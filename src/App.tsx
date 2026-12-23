import { Contribute } from "./sections/Contribute";
import { Features } from "./sections/Features";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { HowItWorks } from "./sections/HowItWorks";
import { Privacy } from "./sections/Privacy";
import { SelfHost } from "./sections/SelfHost";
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
        <SelfHost />
        <Contribute />
      </main>
      <Footer />
    </div>
  );
}
