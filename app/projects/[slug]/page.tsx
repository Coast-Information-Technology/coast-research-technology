import { withSocialPreview } from "@/lib/social-preview";
import {projectServices,projectService,servicePath,discuss} from "@/lib/engineering";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import AsanchaHomepagePreview from "@/components/projects/AsanchaHomepagePreview";
import TechEduHomepagePreview from "@/components/projects/TechEduHomepagePreview";
import NoornestHomepagePreview from "@/components/projects/NoornestHomepagePreview";
import { notFound } from "next/navigation";
import { projectBySlug, projects, listedProjects } from "@/lib/projects-data";

type PageProps = {params:{slug:string}};
export function generateStaticParams(){return projects.map(({slug})=>({slug}));}
export function generateMetadata({params}:PageProps): Metadata {
  const project=projectBySlug(params.slug);
  if(!project)return {title:"Project Not Found | Coast Research Technology",robots:{index:false}};
  return withSocialPreview({title:`${project.name} — Engineering Case Study | Coast Research Technology`,description:project.summary,openGraph:{title:`${project.name} | Coast Research Technology`,description:project.summary,type:"article"}}, "project-"+project.slug, project.name, "/projects/"+project.slug+"/");
}
export default function ProjectDetailPage({params}:PageProps){
  const project=projectBySlug(params.slug);
  if(!project)notFound();
  const hasCover=project.slug === "asancha" || project.slug === "techedu-solution" || project.slug === "sparkling-wave" || project.slug === "hysync-global" || project.slug === "sharpcredit" || project.slug === "conceptual-integrated-consulting" || project.slug === "noornest-cleaning" || project.slug === "coastlink24" || project.slug === "coast-infrastructure-systems";
  const related=listedProjects.filter(item=>item.slug!==project.slug && (item.industry===project.industry || item.relationship===project.relationship)).slice(0,3);
  return (
    <main id="main-content" className="bg-white text-slate-950">
      <section className="bg-slate-950 px-6 py-16 text-white lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Link href="/projects" className="text-sm font-semibold text-purple-200 hover:underline">← All projects</Link>
          <div className={hasCover ? "mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-12" : ""}>
            <div>
          <p className={`${hasCover ? "" : "mt-8 "}text-xs font-bold uppercase tracking-widest text-purple-200`}>{project.relationship==="client"?"Client engineering project":"CRT & Coast ecosystem"} · {project.industry} <span className="inline-block normal-case tracking-normal font-medium">({project.country})</span></p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{project.name}</h1>
          <p className="mt-4 text-2xl font-semibold text-slate-100">{project.headline}</p>
          <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-200">{project.summary}</p>
          {project.publicUrl && <a href={project.publicUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-lg border border-purple-200 px-5 py-3 font-semibold text-white hover:bg-white hover:text-slate-950">Visit public website <span className="ml-2" aria-hidden="true">↗</span></a>}
            </div>
            {project.slug === "asancha" && (
              <AsanchaHomepagePreview className="overflow-hidden rounded-xl border border-white/20 bg-slate-800" />
            )}
            {project.slug === "techedu-solution" && (
              <TechEduHomepagePreview className="overflow-hidden rounded-xl border border-white/20 bg-slate-800" />
            )}
            {project.slug === "noornest-cleaning" && (
              <NoornestHomepagePreview className="overflow-hidden rounded-xl border border-white/20 bg-slate-800" />
            )}
            {project.slug === "sparkling-wave" && (
              <figure className="overflow-hidden rounded-xl border border-white/20 bg-slate-800">
                <Image src="/media/projects/sparkling-wave-hero.webp" alt="Sparkling Wave public homepage and eligibility interface" width={1280} height={587} className="block h-auto w-full" sizes="(max-width: 1023px) 90vw, 560px" priority />
              </figure>
            )}
            {project.slug === "hysync-global" && (
              <figure className="overflow-hidden rounded-xl border border-white/20 bg-slate-800">
                <Image src="/media/projects/hysync-global-hero.webp" alt="Hysync Global public homepage and logistics hero" width={1280} height={582} className="block h-auto w-full" sizes="(max-width: 1023px) 90vw, 560px" priority />
              </figure>
            )}
            {project.slug === "sharpcredit" && (
              <figure className="overflow-hidden rounded-xl border border-white/20 bg-slate-800">
                <Image src="/media/projects/sharpcredit-ussd-cover.webp" alt="SharpCredit USSD lending project cover" width={1280} height={589} className="block h-auto w-full" sizes="(max-width: 1023px) 90vw, 560px" priority />
              </figure>
            )}
            {project.slug === "conceptual-integrated-consulting" && (
              <figure className="overflow-hidden rounded-xl border border-white/20 bg-slate-800">
                <Image src="/media/projects/cicl-hero.webp" alt="CICL public homepage and consulting hero" width={1280} height={588} className="block h-auto w-full" sizes="(max-width: 1023px) 90vw, 560px" priority />
              </figure>
            )}
            {project.slug === "coastlink24" && (
              <figure className="overflow-hidden rounded-xl border border-white/20 bg-slate-800">
                <Image src="/media/projects/coastlink24-hero.webp" alt="CoastLink24 public homepage and lending infrastructure hero" width={1280} height={592} className="block h-auto w-full" sizes="(max-width: 1023px) 90vw, 560px" priority />
              </figure>
            )}
            {project.slug === "coast-infrastructure-systems" && (
              <figure className="overflow-hidden rounded-xl border border-white/20 bg-slate-800">
                <Image src="/media/projects/coast-infrastructure-hero.webp" alt="Coast Infrastructure Systems public homepage hero" width={1280} height={591} className="block h-auto w-full" sizes="(max-width: 1023px) 90vw, 560px" priority />
              </figure>
            )}
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <section className="rounded-xl bg-slate-50 p-7"><h2 className="text-xl font-bold">The challenge</h2><p className="mt-4 leading-8 text-slate-700">{project.challenge}</p></section>
          <section className="rounded-xl bg-purple-50 p-7"><h2 className="text-xl font-bold">The solution</h2><p className="mt-4 leading-8 text-slate-700">{project.solution}</p></section>
        </div>
        <section className="mt-16" aria-labelledby="features-title">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-800">What the system does</p>
          <h2 id="features-title" className="mt-2 text-3xl font-bold">Key capabilities</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">The most important features explained in everyday language.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {project.features.map(feature=><article className="rounded-xl border border-slate-200 p-6" key={feature.title}><h3 className="text-lg font-semibold">{feature.title}</h3><p className="mt-3 leading-7 text-slate-700">{feature.description}</p></article>)}
          </div>
        </section>
        <section className="mt-14 rounded-xl border border-slate-200 p-7" aria-labelledby="engineering-heading">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-800">Behind the system</p><h2 id="engineering-heading" className="mt-2 text-2xl font-bold">The engineering approach</h2>
          <p className="mt-4 leading-8 text-slate-700">{project.engineering}</p>
        </section>
        <section className="mt-8 rounded-xl bg-slate-50 p-7" aria-labelledby="evidence-heading">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-800">Evidence and outcomes</p><h2 id="evidence-heading" className="mt-2 text-2xl font-bold">What can be demonstrated</h2>
          <p className="mt-4 leading-8 text-slate-700">{project.evidence}</p>
          {project.disclosure && <p className="mt-4 text-sm leading-7 text-slate-600">{project.disclosure}</p>}
        </section>
        {related.length>0 && <section className="mt-16" aria-labelledby="related-title"><h2 id="related-title" className="text-2xl font-bold">Explore related projects</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{related.map(p=><Link className="rounded-xl border border-slate-200 p-5 hover:border-purple-500 hover:bg-purple-50" key={p.slug} href={`/projects/${p.slug}`}><h3 className="font-semibold">{p.name}</h3><p className="mt-2 text-sm leading-6 text-slate-700">{p.headline}</p><span className="mt-4 block font-semibold text-purple-800">View project →</span></Link>)}</div></section>}
        <section className="mt-12"><h2 className="text-2xl font-semibold">Related engineering services</h2><div className="mt-4 flex flex-wrap gap-3">{projectServices(project.slug).map(s=><Link className="rounded-full bg-purple-50 px-4 py-2 font-semibold text-purple-900" key={s.slug} href={servicePath(s.slug)}>{s.title} →</Link>)}</div></section>
        <div className="mt-16 rounded-2xl bg-slate-950 p-8 text-white md:flex md:items-center md:justify-between md:gap-6"><div><h2 className="text-2xl font-bold">Need a system built for your organization?</h2><p className="mt-3 leading-7 text-slate-200">Talk to CRT about architecture, custom applications, automation, integrations, and ongoing technical support.</p></div><Link href={discuss(projectService(project.slug)||"",project.slug)} className="mt-6 inline-flex shrink-0 rounded-lg bg-white px-6 py-3 font-semibold text-slate-950 hover:bg-purple-100 md:mt-0">Discuss a similar project →</Link></div>
      </div>
    </main>
  );
}
