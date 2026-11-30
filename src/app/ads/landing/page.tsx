import Link from "next/link";

export default function GoogleAdsLanding() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 20% 0%, rgba(34, 133, 90, 0.08), transparent 70%)" }} />

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-16 lg:py-24">
        <section className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-accent">
            Colorado cannabis accounting
          </p>
          <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            280E and 471(c) cost allocation for Colorado operators
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-text-secondary">
            Tranquillo Green is self-serve cost allocation and CPA-ready workpapers for Colorado cannabis operators.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/auth" className="inline-flex h-12 items-center justify-center rounded-xl bg-brand px-8 text-sm font-semibold text-white shadow-sm hover:bg-brand/90 transition-all">
              Get Started
            </Link>
            <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-xl border border-border px-8 text-sm font-semibold text-text-secondary hover:border-brand/30 hover:text-brand transition-all">
              Contact
            </Link>
          </div>
        </section>

        <footer className="mt-16 text-center">
          <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-brand/30 to-transparent mb-6" />
          <p className="text-xs text-text-faint">Tranquillo Green — Cannabis financial operations for Colorado operators</p>
        </footer>
      </div>
    </main>
  );
}
