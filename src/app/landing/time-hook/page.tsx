import Link from "next/link";

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

const capabilities = [
  { title: "280E and 471(c) allocation", desc: "Cost allocation for Colorado cannabis operators, with a record of how each amount was assigned." },
  { title: "Inventory alongside the books", desc: "Inventory activity can be reviewed next to the general ledger." },
  { title: "More than one license", desc: "Separate books for operators that hold more than one Colorado license." },
  { title: "CPA-ready workpapers", desc: "Exports a CPA can review, including allocation support." },
  { title: "Period close", desc: "A close checklist for the books, allocations, and reconciliations." },
  { title: "Cash activity", desc: "A place to record cash counts, deposits, and differences." },
];

export default function TimeHookPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 20% 0%, rgba(34, 133, 90, 0.08), transparent 70%), radial-gradient(ellipse 60% 50% at 80% 100%, rgba(212, 146, 42, 0.04), transparent 60%)" }} />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-16 lg:py-24">
        <section className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-accent backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Colorado cannabis accounting
          </div>

          <h1 className="mt-8 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            280E and 471(c) workpapers for Colorado operators
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-secondary">
            Tranquillo Green is self-serve cost allocation and CPA-ready workpapers for Colorado cannabis operators.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/demo" className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand px-8 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-brand/90">
              Schedule a Demo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/pricing" className="inline-flex h-12 items-center rounded-xl border border-border px-8 text-sm font-semibold text-text-secondary hover:border-brand/30 hover:text-brand transition-all">
              View Pricing
            </Link>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-text-muted mb-8">
            What the product includes
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((card) => (
              <div key={card.title} className="rounded-2xl border border-border bg-surface/40 p-5 backdrop-blur-sm">
                <h3 className="text-base font-semibold text-text-primary">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-accent/20 bg-accent/5 p-6">
          <h3 className="text-base font-semibold text-text-primary">For CPA firms</h3>
          <p className="mt-1 text-sm text-text-secondary">
            Firm access includes a multi-client view and workpaper exports.
          </p>
          <Link href="/partner" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent/80">
            Partner page <ArrowRight className="h-3 w-3" />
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
