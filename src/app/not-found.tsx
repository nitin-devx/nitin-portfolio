import Link from "next/link";
import Container from "@/components/ui/Container";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center">
      <Container>
        <p className="font-mono text-sm text-muted">
          HTTP STATUS / 404
        </p>

        <h1 className="mt-5 font-serif text-8xl md:text-[150px]">
          Lost in the
          <br />

          <em className="text-[#5d735b]">
            system.
          </em>
        </h1>

        <p className="mt-6 max-w-md leading-7 text-muted">
          The resource you requested could not be found.
          It may have moved or no longer exists.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-3 bg-primary px-5 py-3 text-sm text-background"
        >
          <ArrowLeft size={16} />
          Return to homepage
        </Link>
      </Container>
    </main>
  );
}