import {shareImage} from "@/lib/share-image";
import Directory from "./Directory";

export const metadata = {
  alternates: {canonical:"/talent"},
  description:"Explore technical profiles, skills and projects from CRT and request an introduction.",
  openGraph: { images: [shareImage("/media/social/talent.png")] },
  title:"Find technical talent | CRT", robots:{index:false}};

export default function Page() {
  return <main id="main-content" className="min-h-screen bg-slate-50 px-6 pb-16 pt-32 text-slate-950">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-bold uppercase tracking-widest text-purple-800">CRT Talent</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Find talent for your team</h1>
      <p className="my-4 max-w-2xl text-lg text-slate-700">Explore project contributions and professional skills, then ask CRT for an introduction.</p>
      <Directory/>
      <a className="mt-7 inline-block font-semibold text-purple-800" href="/contact?inquiry=talent#start-conversation">Request talent →</a>
    </div>
  </main>;
}
