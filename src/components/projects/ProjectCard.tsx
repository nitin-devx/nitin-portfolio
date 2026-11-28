import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article className="flex flex-col justify-between border border-border bg-surface p-6">
      <div>
        <p className="font-mono text-xs uppercase text-muted">
          {project.category}
        </p>

        <h2 className="mt-4 font-serif text-4xl">
          {project.title}
        </h2>

        <p className="mt-4 text-sm leading-7 text-muted">
          {project.description}
        </p>

        <div className="my-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="border border-border px-2 py-1 font-mono text-xs"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      <Link
        href={`/projects/${project.id}`}
        className="flex items-center justify-between border-t border-border pt-4 text-sm font-medium hover:text-muted"
      >
        Read case study
        <ArrowUpRight size={16} />
      </Link>
    </article>
  );
}