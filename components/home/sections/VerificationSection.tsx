import Link from "next/link";
import { verification } from "@/lib/homepage-data";
import { Action, SectionHeading } from "../HomeUI";

export default function VerificationSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <SectionHeading eyebrow="Trust and authenticity" title="Verification Backed By Evidence" description="Trust is strengthened through verification. CRT provides verification systems that help individuals, employers, institutions, recruiters, and organizations validate credentials, confirm affiliations, and review approved capability information where applicable." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{verification.map(([name, href]) => <Link key={name} href={href} className="rounded-lg border border-slate-200 p-6 font-semibold hover:border-purple-500 hover:bg-purple-50">{name} <span className="float-right text-purple-700" aria-hidden="true">↗</span></Link>)}</div>
            <p className="mt-6 text-sm font-medium text-slate-600">Authenticity · Identity · Affiliation · Capability · Evidence</p>
            <div className="mt-8"><Action href="/verify">Start Verification</Action></div>
          </section>
  );
}
