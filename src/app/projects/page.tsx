import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Projects | ${profile.name}`,
  description: `Explore software engineering projects built by ${profile.name}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <main className="py-16">
        <Container>
          <p className="font-mono text-xs text-muted">
            PORTFOLIO / ENGINEERING WORK
          </p>

          <h1 className="mt-5 font-serif text-6xl md:text-8xl">
            Things I&apos;ve built.
          </h1>

          <p className="mt-5 max-w-xl leading-7 text-muted">
            A collection of engineering projects exploring
            backend systems, web applications, networking
            and software architecture.
          </p>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
}