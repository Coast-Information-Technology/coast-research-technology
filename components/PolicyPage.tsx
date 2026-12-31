import Link from "next/link";
import { address } from "@/lib/office";
export default function PolicyPage({title,lead,sections}:{title:string;lead:string;sections:string[][]}){
 return <main id="main-content" className="bg-white text-slate-950">
   <header className="bg-slate-950 px-6 pb-14 pt-36 text-white">
     <div className="mx-auto max-w-3xl"><Link href="/" className="text-sm font-semibold text-purple-200">← Coast Research Technology</Link>
       <h1 className="my-5 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
       <p className="text-lg leading-8 text-slate-200">{lead}</p>
     </div>
   </header>
   <article className="mx-auto max-w-3xl space-y-9 px-6 py-14 lg:px-0">
     {sections.map(([heading,...lines])=><section key={heading}>
       <h2 className="mb-3 text-2xl font-semibold">{heading}</h2>
       {lines.map(line=><p key={line} className="mt-3 leading-7 text-slate-700">{line}</p>)}
     </section>)}
     <section className="rounded-2xl bg-purple-50 p-6">
       <h2 className="mb-3 text-xl font-semibold">Contact CRT</h2>
       <address className="not-italic leading-7">{address}</address>
       <a className="break-words font-semibold text-purple-800 underline" href={"mailto:hello@coastresearchtechnology.com?subject="+encodeURIComponent(title)}>hello@coastresearchtechnology.com</a>
     </section>
   </article>
 </main>
}
