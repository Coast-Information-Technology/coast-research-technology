import Link from "next/link";

export default function TalentSection() {
  return (
    <section className="bg-purple-950 px-6 py-16 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-purple-200">CRT Talent</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight">Discover talent through their work.</h2>
          <p className="mt-4 max-w-xl leading-7 text-purple-100">See the problem each person tackled, what they built and how they tested it. Students and graduates choose whether to share their work, and CRT reviews each profile before publication.</p>
          <div className="mt-6 flex flex-wrap items-center gap-6 font-semibold">
            <Link href="/talent" className="rounded-lg bg-white px-5 py-3 text-purple-950">Explore sample profiles →</Link>
            <Link href="/contact?inquiry=talent#start-conversation" className="hover:underline">Request talent →</Link>
          </div>
        </div>
        <div className="rounded-2xl border border-purple-400/40 bg-white/5 p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-200">Example project · Data analytics</p>
          <h3 className="mt-4 text-2xl font-semibold">Which products run out first?</h3>
          <p className="mt-3 leading-7 text-purple-100">A student combined sales and stock records to flag products likely to sell out before the next delivery.</p>
          <Link className="mt-5 inline-block font-semibold underline underline-offset-4" href="/talent#analytics">See the sample contribution →</Link>
        </div>
      </div>
    </section>
  );
}
