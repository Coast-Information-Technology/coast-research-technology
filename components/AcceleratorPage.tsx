import WorkExample from "@/components/WorkExample";
import Link from "next/link";
import { trainingLink } from "@/lib/training-links";

type Track = {slug:string;title:string;summary:string;entry:string;task:string;skills:string[];project:string;brief:string;alternative:string;long:string};
export default function AcceleratorPage({track}:{track:Track}) {
  const contact=trainingLink("accelerators/"+track.slug);
  return <main id="main-content" className="bg-white pt-20 text-slate-950">
    <section className="bg-slate-950 px-6 py-14 text-white lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Link className="text-purple-200 hover:underline" href="/training#accelerators">← All accelerator programmes</Link>
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-sm font-bold uppercase tracking-widest text-purple-200">Accelerator programme · 3 months</p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">{track.title}</h1>
            <p className="my-6 max-w-2xl text-xl leading-8 text-slate-200">{track.summary}</p>
              <WorkExample slug={track.slug} />
            <Link className="inline-block rounded-lg bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800" href="#entry">Check entry requirements ↓</Link>
          </div>
          <aside className="rounded-2xl border border-white/20 bg-white/10 p-7">
            <h2 className="text-2xl font-semibold">3 months in Ibadan</h2>
            <ul className="mt-4 space-y-3 text-slate-200"><li>Weekday classes in person</li><li>Personal laptop required</li><li>Existing skills required</li><li>Practical assessment before admission</li></ul>
          </aside>
        </div>
      </div>
    </section>
    <section id="entry" className="mx-auto grid max-w-6xl scroll-mt-20 gap-8 px-6 py-14 lg:grid-cols-2">
      <div><h2 className="text-3xl font-semibold">What you need to know</h2>
        <p className="my-5 leading-7">{track.entry}</p>
        <p className="mb-5 leading-7">You’ll complete a task independently, explain your decisions and adapt to a changed requirement. If you need more practice with the foundations, we’ll recommend a longer programme.</p>
        <Link className="font-semibold text-purple-800 hover:underline" href={"/training/"+track.alternative}>Explore the 7-month {track.long} programme →</Link>
      </div>
      <aside className="rounded-2xl bg-purple-50 p-7"><h3 className="text-xl font-semibold text-purple-900">Example entry task</h3><p className="mt-4 leading-7">{track.task}</p></aside>
    </section>
    <section className="mx-auto max-w-6xl px-6 pb-14">
      <h2 className="text-3xl font-semibold">What you’ll practise</h2>
      <ol className="my-7 grid gap-4 md:grid-cols-3">{track.skills.map((skill,i)=><li key={skill} className="rounded-xl border border-slate-200 p-6 leading-7"><span className="mb-3 block font-bold text-purple-800">0{i+1}</span>{skill}</li>)}</ol>
      <div className="rounded-xl bg-slate-50 p-7"><p className="text-sm font-bold uppercase tracking-widest text-purple-800">Example project</p><h2 className="my-3 text-2xl font-semibold">{track.project}</h2><p className="max-w-3xl leading-7">{track.brief}</p></div>
      <h2 className="mt-12 text-2xl font-semibold">Ready to discuss the January intake?</h2>
      <p className="my-4 leading-7">Tell us about your experience. Admissions will confirm the assessment arrangements, tuition and class dates.</p>
      <Link href={contact} className="inline-block rounded-lg bg-purple-800 px-5 py-3 font-semibold text-white hover:bg-purple-900">Ask about admission →</Link>
    </section>
  </main>;
}
