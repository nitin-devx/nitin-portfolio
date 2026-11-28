import Container from "@/components/ui/Container";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/profile";

const navLinks = [
  { title: "Work", href: "/projects" },
  { title: "Lab", href: "/lab" },
  { title: "Notes", href: "/blog" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header>
      <Container>
        <nav className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-border py-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center bg-primary font-serif text-3xl italic text-accent">
              {profile.initials}
            </span>

            <span className="text-lg font-semibold">
              {profile.name}
            </span>

            <span className="hidden font-mono text-xs text-muted sm:inline">
              / dev
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-sm md:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:underline"
              >
                {link.title}
              </Link>
            ))}

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-border px-3 py-2 transition-colors hover:bg-accent"
            >
              GitHub
              <ArrowUpRight size={14} />
            </a>
          </div>
        </nav>
      </Container>
    </header>
  );
}