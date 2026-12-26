import Link from "next/link";
import { engineering } from "@/lib/homepage-data";
import { Action, SectionHeading } from "../HomeUI";

export default function PhilosophySection() {
  return (
    <section className="bg-purple-50 px-6 py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-20">
              <SectionHeading eyebrow="Why CRT exists" title="Technology Should Build Capability" />
              <div className="space-y-4 text-lg leading-relaxed text-slate-800">
                <p>Many people are exposed to technology.</p>
                <p>Few learn how to think through systems.</p>
                <p>Fewer still learn how to build them.</p>
                <p>Yet the world depends on people who can understand complexity, solve problems, and create systems that improve lives and organizations.</p>
                <p>CRT exists to help develop that capability.</p>
                <p>We focus on learning through implementation, projects, correction, engineering practice, and real-world problem solving.</p>
                <div className="pt-5"><Action href="/about">Learn About CRT</Action></div>
              </div>
            </div>
          </section>
  );
}
