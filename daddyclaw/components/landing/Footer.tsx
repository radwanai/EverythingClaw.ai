import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="py-12 border-t border-line">
      <Container>
        <div className="flex flex-col items-center text-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 bg-coral rounded-full flex items-center justify-center text-sm">
              🦞
            </span>
            <span className="font-[family-name:var(--font-heading)] font-bold text-lg">
              DaddyClaw
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-dim">
            <span>DaddyClaw &copy; {new Date().getFullYear()}</span>
            <span>&middot;</span>
            <a href="https://openclaw.ai" className="hover:text-coral transition-colors">
              Powered by OpenClaw
            </a>
            <span>&middot;</span>
            <a href="#" className="hover:text-coral transition-colors">
              Privacy
            </a>
            <span>&middot;</span>
            <a href="#" className="hover:text-coral transition-colors">
              Terms
            </a>
            <span>&middot;</span>
            <a href="#" className="hover:text-coral transition-colors">
              Contact
            </a>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-dim/60 max-w-md">
            Independent project. Not affiliated with Anthropic or OpenClaw.
          </p>
        </div>
      </Container>
    </footer>
  );
}
