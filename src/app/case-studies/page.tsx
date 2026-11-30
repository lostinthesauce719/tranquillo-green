import Link from "next/link";

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-surface-mid">
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-20">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Case Studies</h1>
        <p className="text-lg text-text-muted leading-relaxed mb-8">
          Tranquillo Green is self-serve 280E and 471(c) cost allocation and CPA-ready workpapers for Colorado cannabis operators.
        </p>
        <Link
          href="/auth"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:text-brand/80"
        >
          Get started <span aria-hidden>→</span>
        </Link>
      </section>
    </main>
  );
}
