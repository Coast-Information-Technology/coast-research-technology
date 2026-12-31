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
                <p>When a customer pays and an order still says “unpaid”, the problem could be in the application, the payment service or the records connecting them.</p>
                <p>Someone has to trace what happened, fix the cause and check that the customer gets the right outcome.</p>
                <p className="font-semibold">That is the kind of judgement we teach and the standard we bring to client work.</p>
                <div className="pt-5"><Action href="/about">Learn About CRT</Action></div>
              </div>
            </div>
          </section>
  );
}