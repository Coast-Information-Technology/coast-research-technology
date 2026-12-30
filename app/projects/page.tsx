import { withSocialPreview, socialOriginForRequest } from "@/lib/social-preview";
import { headers } from "next/headers";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import heroStyles from "./projects-hero.module.css";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";

export function generateMetadata(): Metadata {
  const request = headers();
  return withSocialPreview({
  title: "Engineering Projects & Case Studies | Coast Research Technology",
  description: "Explore CRT engineering projects: intelligent platforms, automated lending, business websites, integrated systems, and applied technical work.",
  robots: { index: true, follow: true },
}, "projects", "Engineering Projects & Case Studies", "/projects/", socialOriginForRequest(request.get("x-forwarded-host"), request.get("x-nf-original-host"), request.get("host")));
}

export default function ProjectsPage({searchParams}:{searchParams?:{category?:string}}) {
  return (
    <main id="main-content" className="min-h-screen bg-white text-slate-950">
      <section className={heroStyles.hero} aria-labelledby="projects-hero-title">
        <div className={heroStyles.layout}>
          <div className={heroStyles.copy}>
            <p className={heroStyles.eyebrow}>Our engineering portfolio</p>
            <h1 id="projects-hero-title" className={heroStyles.heading}>Different Challenges. Real Technology Solutions.</h1>
            <p className={heroStyles.description}>Every project begins with a need. From intelligent property sourcing and digital education to automated financial operations and practical business websites, explore the technology CRT engineers and the problems it helps solve.</p>
          </div>
          <figure className={heroStyles.visual}>
            <Image
              src="/media/projects/crt-projects-hero-engineering.webp"
              alt="Illustration of engineers collaborating around connected software systems, cloud infrastructure, workflows and data analytics."
              width={1200}
              height={800}
              sizes="(min-width: 1280px) 556px, (min-width: 1024px) 45vw, (min-width: 640px) 540px, calc(100vw - 48px)"
              className={heroStyles.image}
              priority
            />
          </figure>
        </div>
      </section>
      <ProjectsExplorer initialCategory={searchParams?.category} />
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
