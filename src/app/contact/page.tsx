import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import { profile } from "@/data/profile";

import {
  ArrowUpRight,
  Code,
  BriefcaseBusiness,
  Mail,
  Download,
} from "lucide-react";

export const metadata: Metadata = {
  title: `Contact | ${profile.name}`,
  description: profile.contactDescription,
};
export default function ContactPage() {
  const contacts = [
  {
    title: "GitHub",
    description: "Explore my projects and contributions.",
    href: profile.links.github,
    icon: Code,
  },
  {
    title: "LinkedIn",
    description: "Connect with me professionally.",
    href: profile.links.linkedin,
    icon: BriefcaseBusiness,
  },
  {
    title: "Email",
    description: "Let's discuss opportunities and projects.",
    href: profile.links.email
      ? `mailto:${profile.links.email}`
      : "",
    icon: Mail,
  },
].filter((contact) => contact.href);

  return (
    <>
      <Navbar />

      <main className="min-h-[70vh] py-16">
        <Container>
          <p className="font-mono text-xs text-muted">
            CONTACT / COLLABORATION
          </p>

          <h1 className="mt-5 font-serif text-6xl md:text-8xl">
            Let&apos;s talk.
          </h1>

          <p className="mt-5 max-w-xl leading-7 text-muted">
             {profile.contactDescription}
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {contacts.map((contact) => {
              const Icon = contact.icon;

              return (
                <a
                  key={contact.title}
                  href={contact.href}
                  target={
                    contact.title === "Email"
                      ? undefined
                      : "_blank"
                  }
                  rel="noopener noreferrer"
                  className="border border-border bg-surface p-6 transition-colors hover:bg-accent/40"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={24} />
                    <ArrowUpRight size={18} />
                  </div>

                  <h2 className="mt-5 text-xl font-medium">
                    {contact.title}
                  </h2>

                  <p className="mt-2 text-sm text-muted">
                    {contact.description}
                  </p>
                </a>
              );
            })}
          </div>

          <a
            href={profile.links.resume}
            download
            className="mt-8 inline-flex items-center gap-3 bg-primary px-5 py-3 text-sm text-background"
          >
            Download Resume
            <Download size={16} />
          </a>
        </Container>
      </main>

      <Footer />
    </>
  );
}