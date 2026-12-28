import Link from "next/link";
import {notFound} from "next/navigation";
import {findPerson,people} from "@/lib/talent";
import {Portrait,Availability} from "@/components/TalentPortrait";
export const metadata={title:"Talent profile | CRT",robots:{index:false}};
export function generateStaticParams(){return people.map(({id})=>({id}));}

export default function Profile({params}:{params:{id:string}}) {
  const p=findPerson(params.id);
  if(!p) notFound();
  return <main id="main-content" className="mx-auto max-w-4xl px-6 pb-20 pt-32 text-slate-950">
    <Link href="/talent" className="font-semibold text-purple-800">← Browse talent</Link>
    <header className="my-7 flex flex-wrap items-center gap-6 rounded-2xl bg-purple-950 p-8 text-white">
      <Portrait person={p} size={124}/><div><p className="text-xs uppercase tracking-widest text-purple-200">CRT Talent</p>
      <h1 className="mt-3 text-4xl font-semibold">{p.name}</h1><p className="my-3 text-lg">{p.role}</p><Availability status={p.status}/></div>
    </header>
    <p className="mb-3"><strong>Preferred work arrangement</strong> · {p.modes.join(" or ")}</p>
    <p className="font-semibold text-purple-800">{p.skills}</p>
    <h2 className="my-5 text-3xl font-bold">{p.project}</h2>
    <p className="leading-7">{p.problem}</p>
    <h3 className="mb-2 mt-6 text-xl font-semibold">My contribution and testing</h3>
    <p className="mb-7 leading-7">{p.work}</p>
    {p.status==="Unavailable"?<p>This profile is unavailable. <Link className="underline" href="/contact?inquiry=talent#start-conversation">Request someone with similar skills →</Link></p>:
      <Link className="inline-block rounded-lg bg-purple-800 px-5 py-3 font-semibold text-white" href={"/contact?inquiry=talent&person="+p.id+"#start-conversation"}>Contact this talent →</Link>}
    <p className="mt-4 text-sm text-slate-600">CRT handles introductions. Personal contact details stay private.</p>
  </main>;
}
