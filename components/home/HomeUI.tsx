import Link from "next/link";
import type { ReactNode } from "react";

export function Action({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return (
    <Link
      href={href}
      className={
        secondary
          ? "inline-flex min-h-12 items-center justify-center rounded-md border border-purple-200 px-6 py-3 font-semibold text-purple-950 transition-colors hover:bg-purple-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
          : "inline-flex min-h-12 items-center justify-center rounded-md bg-purple-800 px-6 py-3 font-semibold text-white transition-colors hover:bg-purple-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
      }
    >
      {children} <span aria-hidden="true" className="ml-2">→</span>
    </Link>
  );
}

export function SectionHeading({ id, eyebrow, title, description, inverse = false }: { id?: string; eyebrow: string; title: string; description?: string; inverse?: boolean }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className={inverse ? "mb-3 text-xs font-bold uppercase tracking-[0.25em] text-purple-200" : "mb-3 text-xs font-bold uppercase tracking-[0.25em] text-purple-700"}>{eyebrow}</p>
      <h2 id={id} className={inverse ? "text-3xl font-semibold tracking-tight text-white md:text-4xl" : "text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl"}>{title}</h2>
      {description && <p className={inverse ? "mt-5 text-lg leading-relaxed text-purple-100" : "mt-5 text-lg leading-relaxed text-slate-700"}>{description}</p>}
    </div>
  );
}

