import Image from "next/image";
import { Action, SectionHeading } from "../HomeUI";
export default function PhilosophySection() {
  return (
    <section className="bg-purple-50 px-6 py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
              <SectionHeading eyebrow="Why CRT exists" title="Technology Is Everywhere. Real Capability Makes the Difference." />
            <Image src="/media/home/crt-web-hom-img-09.webp" width={1200} height={900} sizes="(min-width: 1024px) 544px, 90vw" alt="An engineer connects code to applications, data and infrastructure." className="mx-auto mt-6 h-auto w-full max-w-lg rounded-xl" />
          </div>
              <div className="space-y-4 text-lg leading-relaxed text-slate-800">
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