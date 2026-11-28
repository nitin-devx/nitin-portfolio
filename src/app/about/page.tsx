import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import About from "@/components/sections/About";
import OpenSource from "@/components/sections/OpenSource";
import { Download } from "lucide-react";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `About | ${profile.name}`,
  description: profile.about.description,
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="py-12 md:py-16">
        <Container>
          <p className="font-mono text-xs text-muted">
            PERSONAL / ENGINEERING JOURNEY
          </p>

          <h1 className="mt-5 font-serif text-6xl md:text-8xl">
            Beyond the code.
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-muted">
           {profile.about.description}
          </p>

          <a
            href={profile.links.resume}
            download={`${profile.name}-Resume.pdf`}
            className="mt-6 inline-flex items-center gap-3 bg-primary px-5 py-3 text-sm text-background"
          >
            Download Resume
            <Download size={16} />
          </a>
        </Container>

        <About />
        <OpenSource />
      </main>

      <Footer />
    </>
  );
}