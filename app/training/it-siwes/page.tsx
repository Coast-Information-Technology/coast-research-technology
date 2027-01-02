import {socialPreview} from "@/lib/share-image";
import Link from "next/link";
export const metadata={
  twitter: {card:"summary_large_image" as const,images:[socialPreview("/training/it-siwes")]},
    openGraph: { url:"/training/it-siwes",  images: [socialPreview("/training/it-siwes")] },
  title:"Industrial Training (IT / SIWES) in Ibadan | CRT",description:"University and polytechnic students can complete their placement through CRT’s paid, supervised technical training in Ibadan.",alternates:{canonical:"/training/it-siwes"}};
export default function Page(){
  return <main id="main-content" className="bg-white pt-20 text-slate-950">
    <header className="bg-purple-950 px-6 py-16 text-white"><div className="mx-auto max-w-5xl">
      <Link className="text-purple-200" href="/training">← All training</Link>
      <p className="mt-9 text-sm font-semibold uppercase tracking-widest text-purple-200">Student placement</p>
      <h1 className="my-5 text-4xl font-semibold tracking-tight sm:text-6xl">Industrial Training (IT / SIWES)</h1>
      <p className="max-w-2xl text-lg leading-8">University and polytechnic students can complete their placement through CRT’s paid, supervised technical training in Ibadan.</p>
    </div></header>
    <section className="mx-auto max-w-5xl px-6 py-14">
      <h2 className="text-3xl font-semibold">What you’ll do</h2>
      <ol className="my-7 grid gap-4 sm:grid-cols-2">{["Agree on your technical focus and school requirements","Complete practical assignments with a supervisor","Apply feedback and document your contributions","Present the project and explain what you learned"].map((item,i)=><li key={item} className="rounded-xl bg-purple-50 p-5"><strong className="mr-3 text-purple-800">0{i+1}</strong>{item}</li>)}</ol>
      <h2 className="text-xl font-semibold">Before applying</h2><p className="my-4 leading-7">Tell us your institution and course, current academic level, preferred CRT programme and placement dates. Places are subject to admission and availability. Ask about other durations or continuing after a break.</p>
      <p className="mb-7 leading-7">Weekday classes take place in person in Ibadan. You must bring your own laptop to every training session. The student pays ₦200,000 for three months.</p>
      <Link className="inline-block rounded-lg bg-purple-800 px-5 py-3 font-semibold text-white" href="/contact?inquiry=siwes#start-conversation">Ask about IT / SIWES →</Link>
    </section>
  </main>;
}
