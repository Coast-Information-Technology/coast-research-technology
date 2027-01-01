import {socialPreview} from "@/lib/share-image";
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";

export const metadata: Metadata = {
  alternates: {canonical:"/projects"},
  twitter: {card:"summary_large_image" as const,images:[socialPreview("/projects")]},
    openGraph: { url:"/projects",  images: [socialPreview("/projects")] },
  
  title: "Engineering Projects & Case Studies | Coast Research Technology",
  description: "Explore CRT projects across Nigeria and the United Kingdom, including property platforms, education services and lending systems.",
  robots: { index: true, follow: true },
};

export default function ProjectsPage({searchParams}:{searchParams?:Record<string,string|string[]|undefined>}) {
  return (
    <main id="main-content" className="min-h-screen bg-white text-slate-950">
      <section className="bg-slate-950 px-6 py-20 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-2"><div>
          <p className="text-sm font-bold uppercase tracking-widest text-purple-200">Our engineering portfolio</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">Different Challenges. Real Technology Solutions.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">Explore our work for organisations across Nigeria and the United Kingdom, from helping people find property to helping lenders track repayments. See what each project set out to solve and how the system works.</p>
          </div><Image src="/media/projects/crt-projects-hero-engineering.webp" width={1200} height={800} sizes="(min-width: 1024px) 544px, 90vw" alt="Engineers collaborate on connected software and cloud systems." className="mx-auto mt-6 h-auto w-full max-w-lg rounded-xl" />
        </div>
      </section>
      <ProjectsExplorer key={JSON.stringify(searchParams)} filters={searchParams} />
      <section className="bg-slate-50 px-6 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-9 md:grid-cols-2">
          <div><p className="text-xs font-bold uppercase tracking-widest text-purple-800">Engineering in practice</p><h2 className="mt-3 text-2xl font-bold">The Right Solution Depends on the Problem.</h2><p className="mt-4 leading-8 text-slate-700">A logistics company may need clear quotations. An education platform may need bookings, classrooms, AI-assisted career tools, and subscriptions. A lending system may require automated collection, reconciliation, and continuous technical supervision. We first understand the work the system needs to do.</p></div>
          <div><p className="text-xs font-bold uppercase tracking-widest text-purple-800">Beyond the interface</p><h2 className="mt-3 text-2xl font-bold">Understand the Thinking Behind Each System.</h2><p className="mt-4 leading-8 text-slate-700">Open a case study to learn about the challenge, the solution, the important features, the engineering approach, and the evidence available for public sharing. Technical details are explained without overwhelming newcomers.</p></div>
        </div>
      </section>
      <section className="px-6 py-16 lg:px-8"><div className="mx-auto max-w-7xl rounded-2xl bg-slate-950 px-8 py-12 text-white md:flex md:items-center md:justify-between md:gap-8"><div><h2 className="text-2xl font-bold">Have a Technology Challenge to Solve?</h2><p className="mt-3 max-w-2xl leading-7 text-slate-200">Whether you need a complete application, business automation, system integration, or reliable technical support, talk to CRT about the right engineering approach.</p></div><Link href="/contact?inquiry=engineering#start-conversation" className="mt-6 inline-flex shrink-0 rounded-lg bg-white px-6 py-3 font-semibold text-slate-950 hover:bg-purple-100 md:mt-0">Discuss your project <span className="ml-2" aria-hidden="true">→</span></Link></div></section>
    </main>
  );
}
