"use client";

import {address,hours,social} from "@/lib/office";
import BackToTop from "./BackToTop";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { disableNavWithFooter, matchPath } from "@/utils/disableNavWithFooter";

const columns = [
  ["Company", [["About CRT","/about"],["Our philosophy","/about#philosophy"],["Leadership","/about#founder"],["Talent","/talent"]]],
  ["Training", [["Professional programmes","/training#programmes"],["Accelerators","/training#accelerators"],["IT / SIWES","/training/it-siwes"],["CRT PathFinder","/training/pathfinder"],["Fees and instalments","/training#fees"]]],
  ["Engineering", [["Services","/systems-engineering#services"],["Projects","/projects"],["Request a quote","/contact?inquiry=engineering#start-conversation"],["Discuss a project","/systems-engineering"]]],
  ["Support", [["Contact CRT","/contact"],["Verification","/verification"],["Book a visit","/contact#appointments"],["Get directions","/contact#location"]]]
] as const;

export function Footer() {
  const pathname = usePathname();
  if (!pathname || matchPath(pathname, disableNavWithFooter)) return null;
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-14 text-slate-200 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-slate-700 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map(([title,links])=><nav key={title} aria-label={title+" footer"}>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-purple-200">{title}</h2>
            <ul className="space-y-3">{links.map(([label,href])=><li key={label}><Link href={href} className="hover:underline focus-visible:underline">{label}</Link></li>)}</ul>
          </nav>)}
        </div>
        <div className="grid gap-6 py-9 md:grid-cols-2">
          <div><Link className="text-lg font-bold text-white" href="/">Coast Research Technology</Link>
            <address className="my-2 max-w-md not-italic leading-7">{address}</address><p className="text-sm text-slate-300">{hours}</p>
          </div>
          <div className="min-w-0 md:text-right">
            <a className="block break-words hover:underline" href="mailto:hello@coastresearchtechnology.com">hello@coastresearchtechnology.com</a>
            <a className="my-2 inline-block hover:underline" href="tel:+2348072991328">+234 807 299 1328</a>
            <div className="flex flex-wrap gap-4 md:justify-end">{social.map(([label,url])=><a key={url} className="font-semibold text-purple-200 hover:underline" href={url} rel="noopener noreferrer" target="_blank">{label} ↗</a>)}</div>
          </div>
        </div>
        <nav aria-label="Policies" className="flex flex-wrap gap-5 text-sm underline underline-offset-4">
          <Link href="/privacy">Privacy notice</Link><Link href="/terms">Website terms</Link><Link href="/training/terms">Training terms</Link><Link href="/training/payments">Payments and refunds</Link>
        </nav>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-start justify-between gap-5 pr-14 sm:flex-row sm:items-center border-t border-slate-700 pt-6 text-sm text-slate-300">
        <span>© {new Date().getFullYear()} Coast Research Technology. All rights reserved.</span>
        <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-purple-700 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-purple-600 focus-visible:outline focus-visible:outline-offset-4">Talk to CRT <ArrowUpRight size={19} aria-hidden="true"/></Link>
      </div>
      <BackToTop/>
    </footer>
  );
}
