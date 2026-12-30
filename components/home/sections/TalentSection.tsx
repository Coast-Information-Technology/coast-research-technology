import TalentSlides from "./TalentSlides";
import Link from "next/link";

export default function TalentSection() {
  return (
    <section className="bg-purple-950 px-6 py-16 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-purple-200">CRT Talent</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight">Discover talent through their work.</h2>
          <p className="mt-4 max-w-xl leading-7 text-purple-100">Explore the work of CRT students, graduates and team members. See the problems they tackled, the tools they used and what each person contributed.</p>
          <div className="mt-6 flex flex-wrap items-center gap-6 font-semibold">
            <Link href="/contact?inquiry=talent#start-conversation" className="rounded-lg bg-white px-5 py-3 text-purple-950">Request talent →</Link>
            <Link href="/talent" className="underline underline-offset-4">Browse all talent →</Link>
          </div>
        </div>
        <TalentSlides/>
      </div>
    </section>
  );
}
