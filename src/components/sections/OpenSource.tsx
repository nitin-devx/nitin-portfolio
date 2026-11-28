import Container from "@/components/ui/Container";
import { ArrowUpRight } from "lucide-react";
import { contributions } from "@/data/contributions";

export default function OpenSource() {
  return (
    <section>
      <Container>
        {contributions.map((contribution) => (
          <div
            key={contribution.title}
            className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-6"
          >
            <div>
              <h2 className="font-medium">
                Open Source / {contribution.repository}
              </h2>

              <p className="mt-2 text-sm text-muted">
                {contribution.description}
              </p>
            </div>

            <a
              href={
                contribution.pullRequestUrl ||
                contribution.repositoryUrl
              }
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium"
            >
              {contribution.pullRequestUrl
                ? "View Contribution"
                : "View Repository"}

              <ArrowUpRight size={16} />
            </a>
          </div>
        ))}
      </Container>
    </section>
  );
}