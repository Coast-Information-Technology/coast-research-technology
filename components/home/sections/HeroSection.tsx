import Link from "next/link";
import CapabilityMotion from "./CapabilityMotion";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 pt-28 pb-16 text-white md:pt-44 md:pb-32" aria-labelledby="crt-home-heading">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(135deg, rgba(126,34,206,.3), transparent 55%), repeating-linear-gradient(0deg, transparent 0px, transparent 47px, rgba(255,255,255,.07) 48px), repeating-linear-gradient(90deg, transparent 0px, transparent 47px, rgba(255,255,255,.07) 48px)" }} />
            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
              <div className="lg:grid lg:items-center lg:gap-x-6 lg:grid-cols-[1.23fr_1fr]">
              <div className="min-w-0 lg:col-start-1">
              <p className="mb-6 text-sm font-semibold tracking-[0.28em] text-purple-200">COAST RESEARCH TECHNOLOGY</p>
              <h1 id="crt-home-heading" className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl lg:text-[min(4.7vw,3.75rem)]">
                Systems Built.<br /><span className="text-purple-300">Capability Developed.</span>
              </h1>
              </div>
              <div className="mx-auto my-2 w-full max-w-[16rem] lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:my-0 lg:max-w-none">
                <CapabilityMotion />
              </div>
              <div className="min-w-0 lg:col-start-1">
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-200 md:text-xl">
                At Coast Research Technology, we build and improve technology systems that solve real problems. We also train people to understand technology, think independently, and develop the skills to create, maintain, and improve those systems.
              </p>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-200 md:text-xl">
                Through engineering, practical training, and real-world projects, we help individuals and organizations turn knowledge and ideas into working solutions.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/training" className="inline-flex min-h-12 items-center rounded-md bg-white px-6 py-3 font-semibold text-purple-950 hover:bg-purple-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Explore Training <span aria-hidden="true" className="ml-2">→</span></Link>
                <Link href="/systems-engineering" className="inline-flex min-h-12 items-center rounded-md border border-white/50 px-6 py-3 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Explore Systems Engineering <span aria-hidden="true" className="ml-2">→</span></Link>
              </div>
              </div>
              </div>
              <div className="mt-6 lg:mt-16 flex flex-wrap gap-4 text-sm text-purple-200" aria-label="Our capability model">
                <span>Develop Capability</span><span aria-hidden="true">→</span><span>Demonstrate Capability</span><span aria-hidden="true">→</span><span>Extend Capability Into The World</span>
              </div>
            </div>
          </section>
  );
}