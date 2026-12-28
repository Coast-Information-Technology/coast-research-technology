import { Action } from "../HomeUI";

export default function VerificationSection() {
  return (
    <section className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-purple-700">Verification</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">Check a CRT certificate or ID card</h2>
        <p className="mt-3 leading-7 text-slate-700">Find out how to check a credential, scan a CRT ID card or request confirmation directly from our team.</p>
      </div>
      <Action href="/verification">How to verify</Action>
    </section>
  );
}
