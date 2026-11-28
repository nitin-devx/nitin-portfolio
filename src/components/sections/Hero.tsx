import Container from "@/components/ui/Container";
import { ArrowDownRight, Download } from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="py-12 md:py-20">
      <Container>
        <div className="grid items-end gap-8 md:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase text-muted">
              <span className="size-2 rounded-full bg-primary" />

              {profile.location} / {profile.role}
            </div>

            <h1 className="font-serif text-[clamp(3.5rem,7vw,6rem)] leading-[0.95] tracking-tight">
              {profile.headline.firstLine}

              <br />

              <em className="text-[#5d735b]">
                {profile.headline.secondLine}
              </em>
            </h1>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-4 bg-[#24382d] px-6 py-3 text-sm text-white transition-colors hover:bg-[#354d3e]"
            >
              Explore my work
              <ArrowDownRight size={16} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-3 border border-border px-6 py-3 text-sm transition-colors hover:bg-[#e5e7dc]"
            >
              <Download size={16} />
              Resume
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}