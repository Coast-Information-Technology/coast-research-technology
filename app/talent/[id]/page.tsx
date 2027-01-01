import ProjectMedia from "@/components/projects/ProjectMedia";
import Link from "next/link";
import {notFound} from "next/navigation";
import {findPerson,people} from "@/lib/talent";
import {Portrait,Availability} from "@/components/TalentPortrait";
export function generateMetadata({params}:{params:{id:string}}){
  const person=findPerson(params.id);
  return {title:person ? person.name+" | CRT Talent" : "Talent profile | CRT",
    description:person ? person.role+" · "+person.project : undefined,
    openGraph:{url:"/talent/"+params.id,images:["/media/social/talent.png"]},
    alternates:{canonical:"/talent/"+params.id},robots:{index:false}};
}
export function generateStaticParams(){return people.map(({id})=>({id}));}

export default function Profile({params}:{params:{id:string}}) {
  const p=findPerson(params.id);
  if(!p) notFound();
  return <main id="main-content" className="mx-auto max-w-4xl px-6 pb-20 pt-32 text-slate-950">
    <Link href="/talent" className="font-semibold text-purple-800">← CRT Talent</Link>
    <header className="my-7 flex flex-wrap items-center gap-6 rounded-2xl bg-purple-950 p-5 sm:p-8 text-white">
      <Portrait person={p} size={224} large/><div className="min-w-0 flex-1 basis-60"><p className="text-xs uppercase tracking-widest text-purple-200">CRT Talent</p>
      <h1 className="mt-3 text-3xl sm:text-4xl font-semibold">{p.name}</h1><p className="my-3 text-lg">{p.role}</p>{p.location && <p className="mb-3">{p.location}</p>}<Availability status={p.status}/></div>
    </header>
    {p.modes.length>0&&<p className="mb-3"><strong>Preferred work arrangement</strong> · {p.modes.join(" or ")}</p>}
    {p.experience && <p className="mb-3">{p.experience}</p>}
    {p.engagements && <p className="mb-3"><strong>Engagements</strong> · {p.engagements}</p>}
    {p.education && <p className="mb-5">{p.education}</p>}
    {p.specialisations?<section><h2 className="text-xl font-semibold">Specialisations</h2><p className="mt-2 leading-7">{p.specialisations.join(" · ")}</p></section>:<p className="font-semibold text-purple-800">{p.skills}</p>}
    {(p.projectUrl||p.caseStudy)&&<p className="mt-9 text-xs font-bold uppercase tracking-widest text-purple-800">Featured project</p>}
    <h2 className="my-5 text-3xl font-bold">{p.project}</h2>
        <Link className="mt-4 block max-w-xl" href={"/projects/"+p.projectSlug} aria-label={"Explore "+p.project}><ProjectMedia slug={p.projectSlug} title={p.project} /></Link>
    <p className="leading-7">{p.problem}</p>
    <h3 className="mb-2 mt-6 text-xl font-semibold">{p.testing?"My contribution and testing":"My contribution"}</h3>
    <p className="mb-7 leading-7">{p.work}{p.testing&&" "+p.testing}</p>
    <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-4 font-semibold text-purple-800 underline-offset-4">
      {p.projectUrl&&<a className="underline" href={p.projectUrl} target="_blank" rel="noopener noreferrer">{p.caseStudy ? "Open live app" : "Visit "+p.project} ↗</a>}
      {p.projectSlug&&<Link href={"/projects/"+p.projectSlug} className="underline">Explore the student project →</Link>}
      {p.caseStudy&&<a className="underline" href={p.caseStudy} target="_blank" rel="noopener noreferrer">Read the case study ↗</a>}
    </div>
    {p.skillGroups&&<section className="my-9 rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-2xl font-semibold">{p.skillsTitle||"Creative and technical skills"}</h2>
      <dl className="my-5 divide-y divide-slate-200">{Object.entries(p.skillGroups).map(([name,items])=><div key={name} className="grid gap-2 py-4 sm:grid-cols-[12rem_1fr]"><dt className="font-semibold">{name}</dt><dd className="leading-7 text-slate-700">{items.join(" · ")}</dd></div>)}</dl>
      {p.portfolioUrl&&<a href={p.portfolioUrl} className="mr-6 inline-block font-semibold text-purple-800 underline underline-offset-4">View portfolio ↗</a>}
      {p.githubUrl&&<a className="font-semibold text-purple-800 underline underline-offset-4" href={p.githubUrl} target="_blank" rel="noopener noreferrer">View GitHub profile ↗</a>}
    </section>}
    {p.status==="Unavailable"?<p>Currently unavailable for new opportunities. <Link className="underline" href="/contact?inquiry=talent#start-conversation">Request someone with similar skills →</Link></p>:
      <Link className="inline-block rounded-lg bg-purple-800 px-5 py-3 font-semibold text-white" href={"/contact?inquiry=talent&person="+p.id+"#start-conversation"}>Request an introduction →</Link>}
    <p className="mt-4 text-sm text-slate-600">CRT handles introductions. Personal contact details stay private.</p>
  </main>;
}
