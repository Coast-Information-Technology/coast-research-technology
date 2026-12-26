"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { disableNavWithFooter, matchPath } from "@/utils/disableNavWithFooter";

const columns = [
  { label: "Explore", links: [{ label: "Home", href: "/" }, { label: "About CRT", href: "/about" }, { label: "Training", href: "/training" }, { label: "Systems Engineering", href: "/systems-engineering" }] },
  { label: "Capability", links: [{ label: "Projects", href: "/projects" }, { label: "Talent", href: "/talent" }, { label: "Verification", href: "/verify" }, { label: "Contact CRT", href: "/contact" }] },
] as const;

export function Footer() {
  const pathname = usePathname();
  if (!pathname || matchPath(pathname, disableNavWithFooter)) return null;
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-14 text-slate-200 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div className="max-w-sm">
          <p className="text-lg font-bold tracking-wide text-white">COAST RESEARCH TECHNOLOGY</p>
          <p className="mt-4 leading-relaxed">Systems built. Capability developed. Technical growth through engineering, implementation, and practice.</p>
          <p className="mt-3 text-sm text-slate-300">Based in Ibadan, Oyo State, Nigeria.</p>
        </div>
        {columns.map((column) => (
          <nav aria-label={column.label} key={column.label}>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-[.18em] text-purple-200">{column.label}</h2>
            <ul className="space-y-3">{column.links.map(({label,href})=> (
              <li key={href}><Link href={href} className="rounded text-slate-200 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300">{label}</Link></li>
            ))}</ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-between gap-3 border-t border-slate-700 pt-6 text-sm text-slate-300">
        <span>© {new Date().getFullYear()} Coast Research Technology. All rights reserved.</span>
        <Link href="/contact" className="hover:text-white hover:underline">Talk to CRT</Link>
      </div>
    </footer>
  );
}
