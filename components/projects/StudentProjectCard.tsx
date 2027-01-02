import Link from "next/link";
import {portfolioLink,contributorIds, type Project} from "@/lib/projects-data";
import {findPerson} from "@/lib/talent";
import ProjectMedia from "./ProjectMedia";

export default function StudentProjectCard({project,showRepository=false}:{project:Project;showRepository?:boolean}) {
  return <article className="group relative flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 text-slate-950 transition-shadow hover:shadow-lg focus-within:ring-2 focus-within:ring-purple-500">
    <h3 className="mb-4 text-xl font-bold tracking-tight">{project.name}</h3>
    <ProjectMedia slug={project.portfolio?project.slug+"-architecture":project.slug} title={project.name}/>
    <p className="text-xs font-bold uppercase tracking-wider text-purple-800">{project.portfolio?"Collaborative industry project":project.credit?"Individual project":"Student project"} · {project.industry}{project.inProgress && " · In development"}</p>
    <p className="mt-3 font-semibold">{project.headline}</p>
    <p className="mt-3 flex-1 text-sm leading-6 text-slate-700">{project.summary}</p>
    {contributorIds(project).map(id=>{
      const person=findPerson(id);
      return person && <Link key={id} href={"/talent/"+id} className="relative z-10 mt-3 w-fit text-sm font-semibold text-purple-800 hover:underline">{project.credit?project.credit+" · ":"By "}{person.name}</Link>
    })}
    <p className="mt-4 text-sm text-slate-600">{project.solutionType}</p>
    {project.technologies?.length ? <ul aria-label="Technologies used" className="mt-2 flex flex-wrap gap-1.5">{project.technologies.map(s=><li className="rounded-md bg-purple-50 px-2 py-1 text-xs font-medium text-purple-900" key={s}>{s}</li>)}</ul>:null}
    {showRepository && project.repoUrl && <a className="relative z-10 mt-4 w-fit py-2 text-sm font-semibold text-purple-800 underline underline-offset-4" href={project.repoUrl} target="_blank" rel="noopener noreferrer">{project.repoLabel || "View code on GitHub"} ↗</a>}
    <Link className="mt-5 font-semibold text-purple-800 after:absolute after:inset-0 after:rounded-2xl group-hover:underline" href={portfolioLink(project)}>Explore project<span className="sr-only"> {project.name}</span> →</Link>
  </article>
}
