import Link from "next/link";
import Image from "next/image";
import {notFound, permanentRedirect} from "next/navigation";
import {EngineeringCTA,ServiceIcon} from "@/components/EngineeringUI";
import {services,serviceFor,servicePath,discuss} from "@/lib/engineering";
import {guides} from "@/lib/engineering-content";
import {getServicePrices} from "@/lib/service-pricing";
import {projects} from "@/lib/projects-data";

type Props={params:{slug:string}};
export function generateStaticParams(){return services.map(({slug})=>({slug}));}
export function generateMetadata({params}:Props){
  if(params.slug==="ui-ux-design") permanentRedirect("/systems-engineering#services");
  const s=serviceFor(params.slug);
  if(!s)notFound();
  const title=s.title+" in Nigeria | Coast Research Technology";
  const url=servicePath(s.slug);
  const description=s.short+" Explore how CRT works, what affects pricing and how to discuss your project.";
  return {title,description,alternates:{canonical:url},openGraph:{title,description,url,type:"website"}};
}
export default async function ServicePage({params}:Props){
  if(params.slug==="ui-ux-design") permanentRedirect("/systems-engineering#services");
  const s=serviceFor(params.slug);
  if(!s)notFound();
  const guide=guides[s.slug], price=(await getServicePrices())[s.slug], href=discuss(s.slug);
  const related=serviceFor(guide.related);
  const examples=projects.filter(p=>s.projects.includes(p.slug));
  const schema={"@context":"https://schema.org","@type":"Service",name:s.title,description:s.description,url:"https://coastresearchtechnology.com"+servicePath(s.slug),provider:{"@type":"Organization",name:"Coast Research Technology",url:"https://coastresearchtechnology.com"}};
  return <main id="main-content" className="bg-white pt-20 text-slate-950">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <section className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-9 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap gap-2 text-sm text-purple-200"><Link href="/">Home</Link> / <Link href="/systems-engineering">Engineering</Link> / <span aria-current="page">{s.title}</span></nav>
        <div className="grid items-center gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2"><h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">{s.title}</h1>
            <p className="my-7 max-w-2xl text-lg leading-8 text-slate-200">{s.description}</p><EngineeringCTA href={href}/>
          </div>
          <aside className="rounded-2xl bg-purple-100 p-7 text-purple-950">
            <ServiceIcon slug={s.slug}/><h2 className="mt-6 text-sm font-bold uppercase tracking-widest">Project guide</h2>
            <p className="mb-3 mt-2 text-2xl font-bold">{price?"From ₦"+price.toLocaleString("en-US"):"Priced after assessment"}</p>
            <p className="leading-6">We confirm the scope, delivery schedule and any ongoing costs before quoting.</p>
            <p className="mt-5 border-t border-purple-300 pt-5 font-semibold">{s.question}</p>
          </aside>
        </div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-widest text-purple-800">Example workflow</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{guide.heading}</h2>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">{guide.scenario}</p>
      <figure className="mt-8 max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
        <Image src={`/media/engineering/examples/${s.slug}.svg`} width={1280} height={720} alt={`Illustrative workflow: ${guide.heading}. Fictional example data.`} unoptimized className="h-auto w-full"/>
        <figcaption className="px-4 py-3 text-xs leading-6 text-slate-600 sm:px-6 sm:text-sm">Illustrative example using fictional records. The steps below explain the workflow; no client data is shown.</figcaption>
      </figure>
      <ol className="my-9 grid gap-5 md:grid-cols-3">{guide.steps.map((line,i)=>{
        const [title,body]=line.split("|");
        return <li key={title} className="rounded-2xl bg-slate-50 p-6"><span className="text-sm font-bold text-purple-700">0{i+1}</span><h3 className="my-3 text-xl font-semibold">{title}</h3><p className="leading-7 text-slate-700">{body}</p></li>;
      })}</ol>
      <div className="grid gap-8 border-t pt-10 md:grid-cols-2">
        <div><h2 className="text-2xl font-semibold">{guide.faq}</h2><p className="my-4 leading-7 text-slate-700">{guide.answer}</p>
        {related&&<Link className="font-semibold text-purple-800" href={servicePath(related.slug)}>Explore {related.title} →</Link>}</div>
        <div><h2 className="mb-3 text-2xl font-semibold">{examples.length?"Related work":"What to bring to our first conversation"}</h2>
          {examples.length?examples.map(p=><Link key={p.slug} href={"/projects/"+p.slug} className="flex justify-between border-b py-3 font-semibold text-purple-800">{p.name} <span>↗</span></Link>):<p className="leading-7">{s.question} A brief outline is enough. Please leave out passwords, customer records and confidential documents.</p>}
        </div>
      </div>
      <div className="mt-12 rounded-2xl bg-purple-50 p-8"><h2 className="mb-5 text-2xl font-semibold">Tell us about your project</h2><EngineeringCTA href={href}/></div>
    </section>
  </main>;
}
