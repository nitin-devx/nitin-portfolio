import Container from "@/components/ui/Container";
import { ArrowDownRight } from "lucide-react";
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

          <div className="md:border-l md:border-border md:pl-6">
            <p className="max-w-sm text-sm leading-7 text-muted md:text-base">
              {profile.introduction}
            </p>

            <a
              href="#work"
              className="mt-5 inline-flex items-center gap-5 bg-primary px-5 py-3 text-sm text-background transition-colors hover:bg-primary/90"
            >
              Explore my work
              <ArrowDownRight size={17} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}