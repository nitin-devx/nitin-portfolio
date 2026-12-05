import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import { articles } from "@/data/articles";
import ConcurrencyArticleExtras from "@/components/concurrency/ConcurrencyArticleExtras";

import { profile } from "@/data/profile";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const article = articles.find(
    (article) => article.slug === slug
  );

  return {
    title: article
      ? `${article.title} | ${profile.name}`
      : "Article Not Found",

    description: article?.description,
  };
}

export default function ArticlePage({ params }: PageProps) {
  return (
    <>
      <Navbar />

      <Suspense
        fallback={
          <Container>
            <div className="py-20 text-muted">
              Loading article...
            </div>
          </Container>
        }
      >
        <ArticleContent params={params} />
      </Suspense>

      <Footer />
    </>
  );
}

async function ArticleContent({ params }: PageProps) {
  const { slug } = await params;

  const article = articles.find(
    (article) => article.slug === slug
  );

  if (!article) {
    notFound();
  }

  return (
    <main className="py-16">
      <Container>
        <article className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted"
          >
            <ArrowLeft size={16} />
            All articles
          </Link>

          <p className="mt-10 font-mono text-xs uppercase text-muted">
            {article.category}
          </p>

          <h1 className="mt-5 font-serif text-5xl md:text-7xl">
            {article.title}
          </h1>

          <p className="mt-5 text-lg leading-7 text-muted">
            {article.description}
          </p>

          <div className="mt-10 space-y-10 border-t border-border pt-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-3xl">
                  {section.heading}
                </h2>

                <p className="mt-4 leading-8 text-muted">
                  {section.content}
                </p>
              </section>
            ))}
          </div>

          {slug === "understanding-bounded-concurrency" && (
            <div className="mt-12 border-t border-border pt-10">
              <ConcurrencyArticleExtras />
            </div>
          )}
          {slug === "understanding-lru-cache" && (
            <Link
              href="/lab"
              className="mt-10 inline-flex bg-primary px-5 py-3 text-sm text-background"
            >
              Try the interactive cache simulator →
            </Link>
          )}
        </article>
      </Container>
    </main>
  );
}