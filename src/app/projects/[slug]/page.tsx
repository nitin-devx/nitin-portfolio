import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CacheArchitecture from "@/components/diagrams/CacheArchitecture";

import { projects } from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";

import { profile } from "@/data/profile";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.id === slug
  );

  return {
    title: project
      ? `${project.title} | ${profile.name}`
      : "Project Not Found",

    description: project?.description,
  };
}

export default function ProjectPage({ params }: PageProps) {
  return (
    <>
      <Navbar />

      <Suspense
        fallback={
          <Container>
            <div className="min-h-[60vh] py-16 text-muted">
              Loading project...
            </div>
          </Container>
        }
      >
        <ProjectContent params={params} />
      </Suspense>

      <Footer />
    </>
  );
}

async function ProjectContent({ params }: PageProps) {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.id === slug
  );

  const study = caseStudies[slug];

  if (!project || !study) {
    notFound();
  }

  const sections = [
    {
      title: "Core Features",
      items: study.features,
    },
    {
      title: "Engineering Challenges",
      items: study.challenges,
    },
    {
      title: "Testing Approach",
      items: study.testing,
    },
    {
      title: "Future Improvements",
      items: study.futureImprovements,
    },
  ];

  return (
    <main className="py-12 md:py-16">
      <Container>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted"
        >
          <ArrowLeft size={16} />
          All projects
        </Link>

        <header className="my-10">
          <p className="font-mono text-xs uppercase text-muted">
            CASE STUDY / {project.category}
          </p>

          <h1 className="mt-5 font-serif text-5xl md:text-8xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-muted">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-border px-3 py-2 font-mono text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-primary px-4 py-3 text-sm text-background"
              >
                Source Code
                <ArrowUpRight size={16} />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-border px-4 py-3 text-sm"
              >
                Live Demo
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          <section>
            <SectionHeading
              title="The Problem"
              label="01"
            />

            <p className="leading-7 text-muted">
              {study.problem}
            </p>
          </section>

          <section>
            <SectionHeading
              title="The Solution"
              label="02"
            />

            <p className="leading-7 text-muted">
              {study.solution}
            </p>
          </section>
        </div>

        <section className="mt-12">
          <SectionHeading
            title="System Architecture"
            label="03"
          />

          <div className="bg-primary p-5 text-background md:p-8">
            {slug === "distributed-cache" ? (
              <CacheArchitecture />
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                {study.architecture.map((node) => (
                  <span
                    key={node}
                    className="border border-accent/40 px-4 py-3 font-mono text-xs"
                  >
                    {node}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {sections.map((section, index) => (
            <section key={section.title}>
              <SectionHeading
                title={section.title}
                label={`0${index + 4}`}
              />

              <ul className="space-y-3 text-sm leading-7 text-muted">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="border-l border-primary pl-4"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </main>
  );
}