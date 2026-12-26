import Link from "next/link";

type Props = {
  eyebrow: string;
  title: string;
  explanation: string;
  nextHref?: string;
  nextLabel?: string;
};

export default function UpcomingPage({ eyebrow, title, explanation, nextHref = "/contact", nextLabel = "Contact CRT" }: Props) {
  return (
    <main id="main-content" className="min-h-[80vh] bg-white px-6 pb-24 pt-40 text-slate-900 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-[.2em] text-purple-800">{eyebrow}</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-700">{explanation}</p>
        <p className="mt-5 max-w-2xl border-l-4 border-purple-700 bg-purple-50 px-5 py-4 text-slate-800">
          This page is being developed as part of CRT's website modernization. The full content and associated services are not yet available on the preview.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href={nextHref} className="rounded-md bg-purple-800 px-6 py-3 font-semibold text-white hover:bg-purple-950">{nextLabel} →</Link>
          <Link href="/" className="rounded-md border border-purple-300 px-6 py-3 font-semibold text-purple-900 hover:bg-purple-50">Return to Homepage →</Link>
        </div>
      </div>
    </main>
  );
}
