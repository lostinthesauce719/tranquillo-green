import Link from "next/link";

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <polyline points="3.5 8 6.5 11 12.5 5" />
    </svg>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

const capabilities = [
  "Self-serve 280E and 471(c) cost allocation",
  "CPA-ready workpapers",
  "Inventory records kept alongside the books",
  "Books for operators with more than one Colorado license",
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 20% 0%, rgba(34, 133, 90, 0.08), transparent 70%), radial-gradient(ellipse 60% 50% at 80% 100%, rgba(212, 146, 42, 0.04), transparent 60%)" }} />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-16 lg:py-24">
        <section className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Colorado cannabis accounting
          </div>

          <h1 className="mt-8 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            280E and 471(c) cost allocation for Colorado operators
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary">
            Tranquillo Green is self-serve 280E and 471(c) cost allocation and CPA-ready workpapers for Colorado cannabis operators.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/auth" className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand px-8 text-sm font-semibold text-ink shadow-sm hover:bg-brand/90 transition-all">
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/auth" className="inline-flex h-12 items-center rounded-xl border border-border px-8 text-sm font-semibold text-text-secondary hover:border-brand/30 hover:text-brand transition-all">
              Sign In
            </Link>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-xl font-bold text-text-primary">What the product does</h2>
          <ul className="mt-6 space-y-3">
            {capabilities.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span className="text-sm text-text-secondary">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-text-muted">
            CPA firms can review the same workpapers. See the partner page for how firm access is set up.
          </p>
          <Link href="/partner" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent/80">
            CPA partners <ArrowRight className="h-3 w-3" />
          </Link>
        </section>

        <footer className="mt-16">
          <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
          <div className="mt-8 flex flex-wrap justify-center gap-8 text-xs text-text-faint">
            <Link href="/pricing" className="hover:text-text-muted transition-colors">Pricing</Link>
            <Link href="/partner" className="hover:text-text-muted transition-colors">CPA Partners</Link>
            <Link href="/contact" className="hover:text-text-muted transition-colors">Contact</Link>
          </div>
          <p className="mt-6 text-center text-xs text-text-faint">Tranquillo Green — Cannabis financial operations for Colorado operators</p>
        </footer>
      </div>
    </main>
  );
}
