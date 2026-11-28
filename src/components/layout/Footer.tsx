import Container from "@/components/ui/Container";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer>
      <Container>
        <div className="flex flex-wrap justify-between gap-3 border-t border-border py-6 font-mono text-[11px] text-muted">
          <span className="uppercase">
            © {profile.footer.year} {profile.name}
          </span>

          <span>{profile.footer.tagline}</span>
        </div>
      </Container>
    </footer>
  );
}