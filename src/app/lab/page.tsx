import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CacheSimulator from "@/features/cache-simulator/CacheSimulator";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Engineering Lab | ${profile.name}`,

  description:
    "Interactive experiments exploring caching and software engineering concepts.",
};

export default function LabPage() {
  return (
    <>
      <Navbar />

      <main className="py-12 md:py-16">
        <Container>
          <p className="font-mono text-xs text-muted">
            ENGINEERING / EXPERIMENTS
          </p>

          <h1 className="mt-5 font-serif text-6xl md:text-8xl">
            The Lab.
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-muted">
            A space to explore how software systems work
            through interactive experiments and simulations.
          </p>

          <section className="mt-12">
            <SectionHeading
              title="Caching & Eviction"
              label="EXPERIMENT 01"
            />

            <CacheSimulator />
          </section>
        </Container>
      </main>

      <Footer />
    </>
  );
}