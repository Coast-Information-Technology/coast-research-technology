"use client";

import { useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./HomeServiceGrid.module.css";

export default function HomeServiceGrid({ children, total }: { children: ReactNode; total: number }) {
  const [expanded, setExpanded] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const control = useRef<HTMLButtonElement>(null);

  function toggle() {
    const opening = !expanded;
    const firstNew = opening
      ? Array.from(grid.current?.querySelectorAll("a") ?? []).find(link => !link.getClientRects().length)
      : undefined;
    setExpanded(opening);
    requestAnimationFrame(() => {
      if (firstNew) {
        firstNew.focus({preventScroll:true});
        if (firstNew.getBoundingClientRect().bottom > window.innerHeight) {
          firstNew.scrollIntoView({block:"center"});
        }
      } else if (!opening) {
        control.current?.focus({preventScroll:true});
        control.current?.scrollIntoView({block:"center"});
      }
    });
  }

  return (
    <>
      <div ref={grid} id="home-engineering-cards" data-expanded={expanded}
        className={styles.cards+" grid gap-4 md:grid-cols-2 lg:grid-cols-3"}>
        {children}
      </div>
      <div className="mt-8 border-t border-slate-200 pt-4 text-center">
        <button ref={control} type="button" aria-controls="home-engineering-cards"
          aria-expanded={expanded} onClick={toggle}
          className="group inline-flex flex-col items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold text-purple-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500 sm:text-base">
          {expanded ? "Show Fewer Services" : <>
            <span className="md:hidden">Explore {total-3} More Engineering Services</span>
            <span className="hidden md:inline">Explore {total-6} More Engineering Services</span>
          </>}
          <span className="rounded-full border border-purple-200 bg-purple-50 p-2 transition-colors group-hover:border-purple-400">
            <ChevronDown aria-hidden="true" size={24} className={"transition-transform duration-300 "+(expanded?"rotate-180":"group-hover:translate-y-0.5")}/>
          </span>
        </button>
      </div>
    </>
  );
}
