import Image from "next/image";
import { Action, SectionHeading } from "../HomeUI";
export default function PhilosophySection() {
  return (
    <section aria-labelledby="crt-philosophy-heading" className="bg-purple-50 px-6 py-14 sm:py-16 lg:px-8 lg:py-20">
            <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-2 lg:gap-16">
              <div className="min-w-0 [&>div]:mb-6 lg:[&>div]:mb-8">
                <SectionHeading id="crt-philosophy-heading" eyebrow="Why CRT exists" title="Technology Is Everywhere. Real Capability Makes the Difference." />
                <figure className="overflow-hidden rounded-2xl border border-purple-100 bg-purple-950 shadow-sm">
                  <Image
                    src="/media/home/crt-web-hom-img-09.webp"
                    alt="Conceptual illustration of an engineer connecting a code module into a layered system of applications, data and infrastructure."
                    width={1200}
                    height={900}
                    sizes="(min-width: 1280px) 608px, (min-width: 1024px) 46vw, calc(100vw - 48px)"
                    className="block h-auto w-full"
                    loading="lazy"
                  />
                </figure>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-slate-800 sm:text-lg">
                <p>We depend on technology every day—in banking, healthcare, education, business, communication, and many other areas of life.</p>
                <p>Yet learning to use technology is not the same as understanding how to build it, keep it working, or fix it when something goes wrong.</p>
                <p>A certificate or job title alone does not prove that someone can solve a real technical problem. What matters is the knowledge, practical skills, judgment, and responsibility they bring to their work.</p>
                <p className="font-semibold">CRT exists to help close this gap.</p>
                <p>We develop people who can understand problems, find their causes, build working solutions, and improve what already exists. We apply those same principles when engineering systems for businesses and organizations.</p>
                <p>Our goal is to contribute to a world where technology works better because the people building and managing it have the knowledge and ability to do their jobs well.</p>
                <div className="pt-5"><Action href="/about">Learn About CRT</Action></div>
              </div>
            </div>
          </section>
  );
}