import {socialPreview} from "@/lib/share-image";
import Link from "next/link";
import {Compass} from "lucide-react";
import Enquiry from "@/app/contact/Enquiry";

export const metadata={
  twitter: {card:"summary_large_image" as const,images:[socialPreview("/training/pathfinder")]},
    openGraph: { url:"/training/pathfinder",  images: [socialPreview("/training/pathfinder")] },
  
  title:"CRT PathFinder | Technology Programme Guidance in Ibadan",
  description:"Explore your interests and get personal guidance from CRT admissions on choosing a technology programme.",
  alternates:{canonical:"https://coastresearchtechnology.com/training/pathfinder"}
};

export default function PathFinder(){
  return <main id="main-content" className="bg-white text-slate-950">
    <section className="bg-slate-950 px-6 pb-16 pt-32 text-white">
      <div className="mx-auto max-w-6xl">
        <Link className="text-purple-200 hover:underline" href="/training">← Back to training</Link>
        <div className="mt-10 flex items-center gap-3 text-xl font-semibold text-purple-200"><Compass size={46} className="rounded-full border border-purple-300/50 bg-purple-900 p-2 motion-safe:transition-transform motion-safe:hover:rotate-45" aria-hidden="true"/>CRT PathFinder</div>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">Find your path in technology</h1>
        <p className="my-7 max-w-2xl text-lg leading-8 text-slate-200">Enjoy finding patterns, making things or working out why something went wrong? Explore how those interests connect to work in technology.</p>
        <Link href="#guidance" className="inline-block rounded-xl bg-purple-700 px-6 py-3 font-semibold hover:bg-purple-600">Explore my interests ↓</Link>
      </div>
    </section>
    <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-16 lg:grid-cols-3">
      <aside><h2 className="text-2xl font-semibold">How guidance works</h2>
        <p className="my-4 leading-7">Your background, interests, strengths and ambitions all matter. You can start even if you have never written code.</p>
        <p className="mb-6 leading-7">You can explore the questions while online submissions are paused. For a personal recommendation, <Link href="/contact?inquiry=training#start-conversation" className="font-semibold text-purple-800 underline">ask the training team</Link> about your interests and goals.</p>
        <p className="mb-6 text-sm text-slate-700">No account required. You can ask for guidance before applying.</p>
        <Link className="font-semibold text-purple-800 underline" href="/training#programmes">Compare all programmes →</Link>
      </aside>
      <section id="guidance" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-8 lg:col-span-2">
        <h2 className="mb-5 text-2xl font-semibold">Tell us about yourself</h2>
        <Enquiry topic="training" title="CRT PathFinder"/>
      </section>
    </div>
  </main>
}
