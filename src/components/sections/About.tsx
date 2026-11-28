import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { education } from "@/data/education";

export default function About() {
  return (
    <section id="about" className="py-12 md:py-16">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading
              title="About me"
              label="01 / PROFILE"
            />

            <h3 className="font-serif text-4xl">
              {profile.about.heading}
            </h3>

            <p className="mt-5 text-sm leading-7 text-muted">
              {profile.about.description}
            </p>

            <p className="mt-3 text-sm leading-7 text-muted">
              {profile.about.currentFocus}
            </p>

            {education.map((item) => (
              <div
                key={item.degree}
                className="mt-6 border-l-2 border-primary pl-4"
              >
                <p className="font-medium">
                  {item.degree} — {item.specialization}
                </p>

                <p className="mt-1 text-sm text-muted">
                  {item.institution} · {item.cgpa} CGPA
                </p>

                {item.duration && (
                  <p className="mt-1 text-xs text-muted">
                    {item.duration}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div>
            <SectionHeading
              title="Tools I use"
              label="02 / STACK"
            />

            {skills.map((skill) => (
              <div
                key={skill.category}
                className="grid grid-cols-[90px_1fr] gap-4 border-b border-border py-3"
              >
                <span className="font-mono text-xs text-muted">
                  {skill.category}
                </span>

                <span className="text-sm">
                  {skill.tools.join(", ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}