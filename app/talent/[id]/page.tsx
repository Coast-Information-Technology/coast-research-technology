import {socialPreview} from "@/lib/share-image";
import StudentProjectCard from "@/components/projects/StudentProjectCard";
import {portfolioFor,portfolioLink} from "@/lib/projects-data";
import {Database,BarChart3,Layers, PenTool, Palette, Layout, ShoppingCart, MessageCircle, CreditCard, Code2, Store, ArrowUpRight} from "lucide-react";
import {SiReact,SiNextdotjs,SiTypescript,SiJavascript,SiPostgresql,SiNodedotjs,SiMongodb,SiFigma,SiGit,SiPhp,SiPrisma,SiSocketdotio,SiTailwindcss} from "react-icons/si";
import styles from "./profile.module.css";
import Link from "next/link";
import {notFound} from "next/navigation";
import {directoryFor,findPerson,people} from "@/lib/talent";
import {Portrait,Availability} from "@/components/TalentPortrait";
export function generateMetadata({params}:{params:{id:string}}){
  const person=findPerson(params.id);
  return {title:person ? person.name+" | CRT Talent" : "Talent profile | CRT",
    description:person ? person.role+" · "+person.project : undefined,
    twitter: {card:"summary_large_image" as const,images:[socialPreview("/talent/"+params.id)]},
    openGraph:{url:"/talent/"+params.id,images:[socialPreview("/talent/"+params.id)]},
    alternates:{canonical:"/talent/"+params.id},robots:{index:person?.indexable===true}};
}
export function generateStaticParams(){return people.map(({id})=>({id}));}

export default function Profile({params}:{params:{id:string}}) {
  const p=findPerson(params.id);
  if(!p) notFound();
  const works=portfolioFor(p.id);
  const specs=p.specialisations||[p.field];
  const busy=p.status==="Unavailable";
  const contact="/contact?inquiry=talent"+(busy?"":"&person="+p.id)+"#start-conversation";
  const action=busy?"Request similar talent":"Request an introduction";
  const count=works.length+" project"+(works.length===1?"":"s");
  const sections=[["overview","Overview"],["skills","Skills"],...(works.length?[["capabilities","Capabilities"],["project-portfolio","Projects"]]:[]),["contact-talent","Contact"]];
  const evidence=works.flatMap(project=>project.features.slice(0,works.length===1?3:1).map(feature=>({project,feature})));
  return <main id="main-content" className="mx-auto max-w-7xl px-5 pb-20 pt-28 text-slate-950 sm:px-8 lg:pt-32">
    <Link href={directoryFor(p.id)} className="font-semibold text-purple-800">← CRT Talent</Link>
    <header className={styles.hero}>
      <div className="relative z-10">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.24em] text-amber-200">CRT Talent</p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{p.name}</h1>
        <p className="my-4 text-xl font-semibold text-purple-200">{p.role}</p>
        <p className="max-w-xl text-lg leading-8">{p.intro}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm"><Availability status={p.status}/>{p.location}{p.crtStatus&&<span className="rounded-md border border-purple-300 px-3 py-1 text-sm text-purple-100">CRT · {p.crtStatus}</span>}</div>
        <div className="mt-7 flex flex-wrap items-center gap-5 font-semibold">
          <Link className={styles.action} href={contact}>{action} →</Link>
          {works.length>0&&<a href="#project-portfolio">Explore projects ↓</a>}
        </div>
      </div>
      <div className={styles.frame}><Portrait person={p} size={310} large/></div>
    </header>
    <nav aria-label="Profile sections" className={styles.nav+" border-b border-slate-200 bg-white"}>
      {sections.map(([id,label])=><a key={id} href={"#"+id} className="text-purple-800 hover:underline">{label}</a>)}
    </nav>
    <section id="overview" className="my-12 grid scroll-mt-48 gap-7 md:grid-cols-2">
      <div><h2 className={styles.title}>About {p.firstName}</h2><p className="mt-4 max-w-xl text-lg leading-8 text-slate-700">{p.bio}</p>
        <div className="mt-6 flex flex-wrap gap-5 font-semibold text-purple-800">
          {p.portfolioUrl&&<a href={p.portfolioUrl} target="_blank" rel="noopener noreferrer">Personal website ↗</a>}
          {p.linkedInUrl&&<a href={p.linkedInUrl} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}
          {p.githubUrl&&<a href={p.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
        </div>
      </div>
      <div className="rounded-2xl border border-purple-100 bg-purple-50 p-6">
        <h3 className="text-lg font-semibold">Professional details</h3>
        <dl className="mt-3 divide-y divide-purple-200">
          {[[ "Portfolio",count],["CRT training status",p.crtStatus],["Work preference",p.modes.join(" · ")],["Engagements",p.engagements],["Experience",p.experience],["Education",p.education],["Membership",p.membership]].map(([label,value])=>value&&<div key={label} className="flex flex-wrap justify-between gap-2 py-3"><dt className="font-semibold">{label}</dt><dd className="whitespace-pre-line">{value}</dd></div>)}
        </dl>
      </div>
    </section>
    <section id="skills" className="scroll-mt-48">
      <h2 className={styles.title}>Areas of specialisation</h2>
      <div className={styles.specialties}>{specs.map(s=>{
        const Icon=icons[s]||Code2;
        return <div key={s} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5"><Icon size={28} aria-hidden="true" className="shrink-0 text-purple-800"/><h3 className="font-semibold">{s}</h3></div>
      })}</div>
      {p.skillGroups&&<div className="mt-8 rounded-3xl bg-purple-50 p-5 sm:p-9">
        <h2 className={styles.title}>{p.skillsTitle||"Creative and technical skills"}</h2>
        <dl className="mt-5 divide-y divide-purple-200">{Object.entries(p.skillGroups).map(([group,skills])=><div key={group} className="grid items-center gap-3 py-4 md:grid-cols-[14rem_1fr]">
          <dt className="font-semibold">{group}</dt><dd className="flex flex-wrap gap-2">{skills.map(s=>{
            const Logo=logos[s];
            return <span key={s} className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium">{Logo&&<Logo aria-hidden="true" className="text-purple-800"/>}{s}</span>
          })}</dd></div>)}</dl>
      </div>}
    </section>
    {works.length>0&&<>
      <section id="capabilities" className="my-12 scroll-mt-48 rounded-3xl bg-slate-950 p-6 text-white sm:p-10">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-purple-200">Demonstrated capabilities</p>
        <h2 className={styles.title}>What {p.firstName} can build</h2>
        <div className="mt-6 divide-y divide-white/20">{evidence.map(({project,feature})=>
          <Link key={project.slug+feature.title} className={styles.proof} href={portfolioLink(project)}>
            <span><strong>{feature.title}</strong><span className="mt-1 block text-sm leading-6 text-purple-100">{feature.description}</span></span>
            <span aria-hidden="true" className={styles.line}/>
            <span className="inline-flex items-center gap-2 font-semibold text-amber-200">{project.name}<ArrowUpRight size={18} aria-hidden="true"/></span>
          </Link>)}</div>
      </section>
      <section id="project-portfolio" tabIndex={-1} className="scroll-mt-48 rounded-2xl focus:outline-none">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><h2 className={styles.title}>Project portfolio</h2><a className="font-semibold text-purple-800" href="/projects?category=student#crt-coast-systems">Browse all student projects →</a></div>
        <div className={"grid gap-6 "+(works.length===1?"max-w-xl mx-auto":works.length===2?"md:grid-cols-2":"md:grid-cols-2 lg:grid-cols-3")}>
          {works.map(project=><StudentProjectCard key={project.slug} project={project} showRepository={p.id==="omojuwa-emmanuel-oluwagbenga"}/>)}
        </div>
      </section>
    </>}
    <section id="contact-talent" className="mt-12 scroll-mt-48 rounded-3xl bg-purple-950 p-7 text-white sm:p-12">
      <h2 className={styles.title}>{busy?"Looking for similar skills?":"Interested in working with "+p.firstName+"?"}</h2>
      <p className="mt-3 max-w-2xl leading-7">{busy?p.firstName+" is currently unavailable. Tell CRT about your team and the work you need help with.":"Tell CRT about the role, your team and what you would like "+p.firstName+" to work on."}</p>
      <div className="mt-6 flex flex-wrap items-center gap-5 font-semibold"><Link href={contact} className={styles.action}>{action} →</Link><Link href={directoryFor(p.id)}>Explore other talent →</Link></div>
    </section>
  </main>
}

const icons:Record<string,typeof Code2>={"Database Design & API Integration":Database,"Responsive Web Design":Layout,"Research & Data Analysis":BarChart3,"Frontend Engineering":Layout,"Full-Stack Development":Code2,"Software Architecture":Layers,"Brand Strategy":Layers,"Product Design":PenTool,"Visual Identity":Palette,"Digital Product Development":Layout,"Service marketplaces":Store,"E-commerce":ShoppingCart,"Real-time messaging":MessageCircle,"Payment integration":CreditCard};
const logos:Record<string,typeof SiReact>={React:SiReact,"Next.js":SiNextdotjs,TypeScript:SiTypescript,JavaScript:SiJavascript,PostgreSQL:SiPostgresql,"Node.js":SiNodedotjs,MongoDB:SiMongodb,Figma:SiFigma,Git:SiGit,PHP:SiPhp,Prisma:SiPrisma,"Socket.IO":SiSocketdotio,"Tailwind CSS":SiTailwindcss};
