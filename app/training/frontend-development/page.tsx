import Link from "next/link";
export const metadata={title:"Frontend Development in Ibadan | CRT",description:"Build interfaces people can use on phones and computers. Learn how a design becomes a working application, from the first layout to a deployed page.",alternates:{canonical:"/training/frontend-development"}};
export default function Page(){
  return <main id="main-content" className="bg-white pt-20 text-slate-950">
    <header className="bg-purple-950 px-6 py-16 text-white"><div className="mx-auto max-w-5xl">
      <Link className="text-purple-200" href="/training">← All training</Link>
      <p className="mt-9 text-sm font-semibold uppercase tracking-widest text-purple-200">Accelerator Programme · 3 months</p>
      <h1 className="my-5 text-4xl font-semibold tracking-tight sm:text-6xl">Frontend Development</h1>
      <p className="max-w-2xl text-lg leading-8">Build interfaces people can use on phones and computers. Learn how a design becomes a working application, from the first layout to a deployed page.</p>
    </div></header>
    <section className="mx-auto max-w-5xl px-6 py-14">
      <h2 className="text-3xl font-semibold">What you’ll do</h2>
      <ol className="my-7 grid gap-4 sm:grid-cols-2">{["Structure content with HTML and CSS","Build interactive screens with JavaScript and React","Connect a form to an API and handle errors","Test keyboard access and responsive layouts"].map((item,i)=><li key={item} className="rounded-xl bg-purple-50 p-5"><strong className="mr-3 text-purple-800">0{i+1}</strong>{item}</li>)}</ol>
      <h2 className="text-xl font-semibold">Example project</h2><p className="my-4 leading-7">Build a course finder with search, filters and an enquiry form. Explain your design decisions and demonstrate what happens when a request fails.</p>
      <p className="mb-7 leading-7">Weekday classes take place in person in Ibadan. Bring your own laptop. Ask admissions about the next intake and fees.</p>
      <Link className="inline-block rounded-lg bg-purple-800 px-5 py-3 font-semibold text-white" href="/contact?inquiry=training&program=frontend-development#start-conversation">Ask about this programme →</Link>
    </section>
  </main>;
}
