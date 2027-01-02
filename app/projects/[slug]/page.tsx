import StudentProjectCard from "@/components/projects/StudentProjectCard";
import {socialPreview} from "@/lib/share-image";
import ProjectMedia from "@/components/projects/ProjectMedia";
import {findPerson} from "@/lib/talent";
import {projectServices,projectService,servicePath,discuss} from "@/lib/engineering";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioCard, contributorIds, projectBySlug, projects } from "@/lib/projects-data";

type PageProps = {params:{slug:string}};
export function generateStaticParams(){return projects.map(({slug})=>({slug}));}
export function generateMetadata({params}:PageProps): Metadata {
  const project=projectBySlug(params.slug);
  if(!project)return {title:"Project Not Found | Coast Research Technology",robots:{index:false}};
  const summaries: Record<string,string> = {
    asancha:"Explore how Asancha connects UK property owners, agents and investors through property search, matching, verification and reviews.",
    "techedu-solution":"See how CRT brought career guidance, CV creation, bookings, classroom attendance and payments together for TechEdu Solution.",
    sharpcredit:"Explore SharpCredit’s USSD lending system, from loan applications and disbursement to repayment tracking and reconciliation.",
    coastlink24:"See how CoastLink24 connects lenders with payroll data, repayment mandates, reconciliation and reporting."
  };
  const description=summaries[project.slug] || project.summary;
  return {alternates:{canonical:"/projects/"+project.slug},title:`${project.name} — ${project.relationship==="student"?"Student Project":"Engineering Case Study"} | Coast Research Technology`,description,twitter: {card:"summary_large_image" as const,images:[socialPreview("/projects/"+project.slug)]},
    openGraph: { url:"/projects/"+project.slug, images: [socialPreview("/projects/"+project.slug)], title:`${project.name} | Coast Research Technology`,description,type:"article"}};
}
export default function ProjectDetailPage({params}:PageProps){
  const project=projectBySlug(params.slug);
  if(!project)notFound();
  const student=project.relationship==="student";
  const authors=student||project.portfolio?contributorIds(project).flatMap(id=>findPerson(id) || []):[];
  const others=projects.filter(item=>item.slug!==project.slug);
  const sharesAuthor=(item:(typeof projects)[number])=>contributorIds(item).some(id=>authors.some(author=>author.id===id));
  const moreByAuthor=authors.length?others.filter(item=>(item.relationship==="student" || item.portfolio) && sharesAuthor(item)).slice(0,3).map(portfolioCard):[];
  const related=student
    ? others.filter(item=>item.relationship==="student" && !sharesAuthor(item))
        .sort((a,b)=>Number(b.industry===project.industry)-Number(a.industry===project.industry)).slice(0,3)
    : others.filter(item=>item.industry===project.industry || item.relationship===project.relationship).slice(0,3);
  return (
    <main id="main-content" className="bg-white text-slate-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
        "@context":"https://schema.org","@type":"BreadcrumbList",
        itemListElement:[["Home","/"],["Projects","/projects"],[project.name,"/projects/"+project.slug]].map(([name,path],i)=>({
          "@type":"ListItem",name,position:i+1,item:"https://coastresearchtechnology.com"+path
        }))
      }).replace(/</g,"\\u003c")}}/>
      <section className="bg-slate-950 px-6 py-16 text-white lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Link href="/projects" className="text-sm font-semibold text-purple-200 hover:underline">← All projects</Link>
          <p className="mt-8 text-xs font-bold uppercase tracking-widest text-purple-200">{project.relationship==="student"?"Student project":project.relationship==="client"?"Client engineering project":"CRT & Coast ecosystem"} · {project.industry} {project.country&&<span className="inline-block normal-case tracking-normal font-medium">({project.country})</span>}</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{project.name}</h1>
          {project.inProgress && <p className="mt-3 text-amber-200">In development</p>}
          <p className="mt-4 text-2xl font-semibold text-slate-100">{project.headline}</p>
          <p className="mt-5 max-w-4xl text-lg leading-8 text-slate-200">{project.summary}</p>
          <ProjectMedia slug={project.slug} title={project.name} detail />
          {project.publicUrl && <a href={project.publicUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-lg border border-purple-200 px-5 py-3 font-semibold text-white hover:bg-white hover:text-slate-950">{project.inProgress ? "Open preview" : student ? "Open live app" : "Visit public website"} <span className="ml-2" aria-hidden="true">↗</span></a>}
          {project.repoUrl && <a className="mt-7 mx-5 inline-flex font-semibold text-white underline underline-offset-4" href={project.repoUrl} target="_blank" rel="noopener noreferrer">{project.repoLabel || "View code on GitHub"} ↗</a>}
          {project.caseStudy && <a className="mt-7 mx-5 inline-flex font-semibold text-white underline underline-offset-4" href={project.caseStudy} target="_blank" rel="noopener noreferrer">Read project case study ↗</a>}
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <section className="rounded-xl bg-slate-50 p-7"><h2 className="text-xl font-bold">The challenge</h2><p className="mt-4 leading-8 text-slate-700">{project.challenge}</p></section>
          <section className="rounded-xl bg-purple-50 p-7"><h2 className="text-xl font-bold">The solution</h2><p className="mt-4 leading-8 text-slate-700">{project.solution}</p></section>
        </div>
        <section className="mt-16" aria-labelledby="features-title">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-800">{student?"Project team":"What the system does"}</p>
          <h2 id="features-title" className="mt-2 text-3xl font-bold">{student&&authors.length?"Project contributions":"Key capabilities"}</h2>
          {student&&authors.length?authors.map(person=><Link key={person.id} className="mt-4 mr-4 inline-block font-semibold text-purple-800" href={"/talent/"+person.id+"#project-portfolio"}>{project.credit?project.credit+" · ":"By "}{person.name} →</Link>):<p className="mt-3 max-w-3xl leading-7 text-slate-700">The most important features explained in everyday language.</p>}
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {project.features.map(feature=><article className="rounded-xl border border-slate-200 p-6" key={feature.title}><h3 className="text-lg font-semibold">{feature.title}</h3><p className="mt-3 leading-7 text-slate-700">{feature.description}</p></article>)}
          </div>
        </section>
        <section className="mt-14 rounded-xl border border-slate-200 p-7" aria-labelledby="engineering-heading">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-800">Behind the system</p><h2 id="engineering-heading" className="mt-2 text-2xl font-bold">The engineering approach</h2>
          <p className="mt-4 leading-8 text-slate-700">{project.engineering}</p>
          {project.technologies && <p className="mt-4 font-semibold">{project.technologies.join(" · ")}</p>}
        </section>
        <section className="mt-8 rounded-xl bg-slate-50 p-7" aria-labelledby="evidence-heading">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-800">Evidence and outcomes</p><h2 id="evidence-heading" className="mt-2 text-2xl font-bold">What can be demonstrated</h2>
          <p className="mt-4 leading-8 text-slate-700">{project.evidence}</p>
          {project.disclosure && <p className="mt-4 text-sm leading-7 text-slate-600">{project.disclosure}</p>}
        </section>
        {project.portfolio&&<section id="contribution" className="mt-14 scroll-mt-28 rounded-2xl bg-purple-50 p-6 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-800">Collaborative industry project · {project.name}</p>
          <h2 className="mt-3 text-3xl font-bold">{project.portfolio.headline}</h2>
          {authors.map(person=><Link key={person.id} href={"/talent/"+person.id+"#project-portfolio"} className="mt-4 inline-block font-semibold text-purple-800">{person.name} · {project.credit} →</Link>)}
          <p className="mt-4 leading-7">{project.portfolio.challenge}</p>
          <ProjectMedia slug={project.slug+"-architecture"} title={project.name} detail/>
          <h3 className="mt-6 text-xl font-semibold">Database design contribution</h3>
          <p className="mt-3 leading-7">{project.portfolio.solution}</p>
          <p className="mt-3 font-semibold">{project.portfolio.technologies?.join(" · ")}</p>
          <p className="mt-4 leading-7">{project.portfolio.evidence}</p>
        </section>}
        {moreByAuthor.length>0 && <section className="mt-16" aria-labelledby="author-projects-title">
          <h2 id="author-projects-title" className="text-2xl font-bold">More projects by {authors.length===1?authors[0].name:"these contributors"}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {moreByAuthor.map(item=><StudentProjectCard key={item.slug} project={item}/>)}
          </div>
          {authors.length===1 && <Link className="mt-6 inline-block font-semibold text-purple-800 hover:underline" href={"/talent/"+authors[0].id+"#project-portfolio"}>View {authors[0].firstName}’s full portfolio →</Link>}
        </section>}
        {related.length>0 && <section className="mt-16" aria-labelledby="related-title"><h2 id="related-title" className="text-2xl font-bold">{student?"Projects by other students":"Explore related projects"}</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{related.map(p=>p.relationship==="student"?<StudentProjectCard key={p.slug} project={p}/>:<Link className="rounded-xl border border-slate-200 p-5 hover:border-purple-500 hover:bg-purple-50" key={p.slug} href={`/projects/${p.slug}`}><h3 className="font-semibold">{p.name}</h3><p className="mt-2 text-sm leading-6 text-slate-700">{p.headline}</p><span className="mt-4 block font-semibold text-purple-800">View project →</span></Link>)}</div></section>}
        {!student&&<section className="mt-12"><h2 className="text-2xl font-semibold">Related engineering services</h2><div className="mt-4 flex flex-wrap gap-3">{projectServices(project.slug).map(s=><Link className="rounded-full bg-purple-50 px-4 py-2 font-semibold text-purple-900" key={s.slug} href={servicePath(s.slug)}>{s.title} →</Link>)}</div></section>}
        {student?<Link href="/projects?category=student#crt-coast-systems" className="mt-10 inline-block font-semibold text-purple-800">← Student projects</Link>:<div className="mt-16 rounded-2xl bg-slate-950 p-8 text-white md:flex md:items-center md:justify-between md:gap-6"><div><h2 className="text-2xl font-bold">Need a system built for your organization?</h2><p className="mt-3 leading-7 text-slate-200">Talk to CRT about architecture, custom applications, automation, integrations, and ongoing technical support.</p></div><Link href={discuss(projectService(project.slug)||"",project.slug)} className="mt-6 inline-flex shrink-0 rounded-lg bg-white px-6 py-3 font-semibold text-slate-950 hover:bg-purple-100 md:mt-0">Discuss a similar project →</Link></div>}
      </div>
    </main>
  );
}
