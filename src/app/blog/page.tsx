import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import { articles } from "@/data/articles";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Engineering Notes | ${profile.name}`,

  description:
    `Technical articles about software engineering by ${profile.name}.`,
};

export default function BlogPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-[70vh] py-16">
        <Container>
          <p className="font-mono text-xs text-muted">
            WRITING / ENGINEERING NOTES
          </p>

          <h1 className="mt-5 font-serif text-6xl md:text-8xl">
            Things I&apos;m learning.
          </h1>

          <p className="mt-5 max-w-xl leading-7 text-muted">
            Notes on backend engineering, system design,
            software architecture and lessons from building projects.
          </p>

          <div className="mt-12 border-t border-border">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="flex items-center justify-between gap-5 border-b border-border py-7 transition-colors hover:bg-surface"
              >
                <div>
                  <p className="font-mono text-xs text-muted">
                    {article.category}
                  </p>

                  <h2 className="mt-3 font-serif text-3xl md:text-4xl">
                    {article.title}
                  </h2>

                  <p className="mt-2 text-sm text-muted">
                    {article.description}
                  </p>
                </div>

                <ArrowUpRight size={22} className="shrink-0" />
              </Link>
            ))}
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
}