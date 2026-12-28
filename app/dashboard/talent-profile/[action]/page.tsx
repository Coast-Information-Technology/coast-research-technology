import {cookies} from "next/headers";
import {notFound} from "next/navigation";
import Link from "next/link";
import type {OwnProfile} from "@/lib/talent-profile";
import TalentWorkspace from "@/components/student/TalentWorkspace";

export const metadata={title:"My talent profile | CRT",robots:{index:false,follow:false}};

export default async function Page({params}:{params:{action:string}}){
  const mode=params.action;
  if(mode!=="add" && mode!=="view" && mode!=="update")notFound();
  const token=cookies().get("crt_access_token")?.value;
  const api=process.env.CRT_STUDENT_API;
  if(!token||!api?.startsWith("https://"))notFound();
  const response=await fetch(api+"/me/talent-profile",{headers:{Authorization:"Bearer "+token},cache:"no-store",redirect:"error"});
  if(!response.ok)notFound();
  const session:{student:boolean;profile:OwnProfile|null}=await response.json();
  if(session.student!==true)notFound();
  const profile=session.profile;
  return <main className="mx-auto max-w-5xl gap-8 px-6 pb-20 pt-32 md:grid md:grid-cols-4">
    <nav aria-label="My talent profile" className="mb-8 space-y-3">
      <h1 className="font-bold">My Talent Profile</h1>
      {["add","view","update"].map(item=><Link key={item} className="block capitalize text-purple-800" aria-current={mode===item?"page":undefined} href={"/dashboard/talent-profile/"+item}>{item} my talent profile</Link>)}
    </nav>
    <div className="md:col-span-3">{mode==="add"&&profile?<Link href="/dashboard/talent-profile/update">You already have a profile. Update it →</Link>:
      mode!=="add"&&!profile?<Link href="/dashboard/talent-profile/add">Create your first profile →</Link>:
      <TalentWorkspace key={mode} mode={mode} profile={profile}/>}</div>
  </main>;
}
