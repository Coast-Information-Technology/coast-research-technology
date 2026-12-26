"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { disableNavWithFooter, matchPath } from "@/utils/disableNavWithFooter";

const links = [
  { label: "Home", href: "/" },
  { label: "About CRT", href: "/about" },
  { label: "Programs", href: "/training" },
  { label: "Systems Engineering", href: "/systems-engineering" },
  { label: "Projects", href: "/projects" },
  { label: "Talent", href: "/talent" },
  { label: "Verification", href: "/verify" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  if (pathname && matchPath(pathname, disableNavWithFooter)) return null;
  const isCurrent = (href: string) => href === pathname || (href !== "/" && !!pathname?.startsWith(href + "/"));
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
      <a href="#main-content" className="sr-only absolute left-4 top-3 z-[60] rounded bg-purple-900 px-4 py-2 text-white focus:not-sr-only">
        Skip to main content
      </a>
      <nav aria-label="Primary navigation" className="mx-auto flex min-h-[80px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Coast Research Technology home" className="flex shrink-0 items-center gap-3 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700">
          <Image src="/logoCoast.png" alt="" width={46} height={46} className="h-11 w-11 object-contain" priority />
          <span className="max-w-[200px] text-sm font-bold leading-tight tracking-wide text-slate-950 sm:text-base">COAST RESEARCH<br />TECHNOLOGY</span>
        </Link>
        <div className="hidden items-center gap-0.5 xl:flex">
          {links.map(({ label, href }) => (
            <Link key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined}
              className={`rounded-md px-2.5 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 ${isCurrent(href) ? "bg-purple-50 text-purple-900" : "text-slate-800 hover:bg-slate-100 hover:text-purple-900"}`}>
              {label}
            </Link>
          ))}
          <Link href="/contact" aria-current={isCurrent("/contact") ? "page" : undefined} className="ml-2 whitespace-nowrap rounded-md bg-purple-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700">Contact CRT</Link>
        </div>
        <button type="button" aria-controls="crt-mobile-navigation" aria-expanded={open} aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-slate-300 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 xl:hidden">
          {open ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
        </button>
      </nav>
      {open && <div id="crt-mobile-navigation" className="max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-lg xl:hidden">
        <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col gap-1">
          {links.map(({ label, href }) => <Link key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined} onClick={() => setOpen(false)} className={`rounded-md px-4 py-3 text-base font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700 ${isCurrent(href) ? "bg-purple-50 text-purple-900" : "text-slate-900 hover:bg-slate-100"}`}>{label}</Link>)}
          <Link href="/contact" onClick={() => setOpen(false)} className="mt-2 rounded-md bg-purple-800 px-4 py-3 text-center font-semibold text-white">Contact CRT</Link>
        </nav>
      </div>}
    </header>
  );
}
