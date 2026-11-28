import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CacheArchitecture from "@/components/diagrams/CacheArchitecture";
import { projects } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function FeaturedProjects() {
    const [featured, ...otherProjects] = projects;

    return (
        <section id="work" className="scroll-mt-8">
            <Container>

                <SectionHeading
                    title="Selected Work"
                    label="2026 / PERSONAL PROJECTS"
                />

                <div className="grid gap-3 md:grid-cols-[1.8fr_1fr]">

                    <article className="bg-primary p-5 text-background sm:p-7 md:row-span-2">

                        <div className="flex flex-wrap justify-between gap-2 font-mono text-[11px] text-accent">
                            <span>01 / BACKEND ENGINEERING</span>
                            <span>FEATURED PROJECT</span>
                        </div>

                        <h3 className="mt-5 font-serif text-4xl lg:text-5xl">
                            {featured.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-background/75">
                            {featured.description}
                        </p>

                        <CacheArchitecture />

                        <div className="flex flex-wrap gap-3 font-mono text-[11px] text-accent">
                            {featured.technologies.map((technology) => (
                                <span key={technology}>
                                    {technology}
                                </span>
                            ))}
                        </div>

                        <Link
                            href={`/projects/${featured.id}`}
                            className="mt-6 inline-flex items-center gap-2 border-b border-accent pb-1 text-sm text-accent"
                        >
                            Engineering Notes
                            <ArrowUpRight size={16} />
                        </Link>

                    </article>

                    {otherProjects.map((project, index) => (
                        <article
                            key={project.id}
                            className={`flex flex-col justify-between border border-border p-6 ${index === 0
                                    ? "bg-surface"
                                    : "bg-[#e4e7da]"
                                }`}
                        >
                            <div>
                                <p className="font-mono text-xs uppercase text-muted">
                                    0{index + 2} / {project.category}
                                </p>

                                <h3 className="mt-4 text-2xl font-medium tracking-tight">
                                    {project.title}
                                </h3>

                                <p className="mt-3 text-sm leading-relaxed text-muted">
                                    {project.description}
                                </p>

                                <div className="my-5 flex flex-wrap gap-2">
                                    {project.technologies.map((technology) => (
                                        <span
                                            key={technology}
                                            className="border border-border px-2 py-1 font-mono text-[10px]"
                                        >
                                            {technology}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-4 border-t border-border pt-4 text-xs font-medium">

                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1"
                                    >
                                        GitHub
                                        <ArrowUpRight size={14} />
                                    </a>
                                )}

                                {project.liveUrl && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1"
                                    >
                                        Live Demo
                                        <ArrowUpRight size={14} />
                                    </a>
                                )}

                            </div>
                        </article>
                    ))}

                </div>
            </Container>
        </section>
    );
}