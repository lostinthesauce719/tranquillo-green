import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-text-primary mb-6">About Tranquillo Green</h1>
        <p className="text-text-secondary leading-relaxed mb-8">
          Tranquillo Green is self-serve 280E and 471(c) cost allocation and CPA-ready workpapers for Colorado cannabis operators.
        </p>
        <Link href="/auth" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand text-white font-medium hover:bg-brand/90 transition">Get Started</Link>
      </div>
    </main>
  );
}