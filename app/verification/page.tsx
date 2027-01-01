import {socialPreview} from "@/lib/share-image";
// app/verification/page.tsx
// Public credential guidance and CRT-assisted confirmation.
import "./samples.css";
import CardScanner from "./CardScanner";
import Samples from "./Samples";
import {Action} from "@/components/home/HomeUI";
import {ShieldCheck,ArrowRight} from "lucide-react";

export const metadata = {
  alternates: {canonical:"/verification"},
  description:"Learn how to check CRT certificates, student and staff identity cards and request confirmation from our team.",
  twitter: {card:"summary_large_image" as const,images:[socialPreview("/verification")]},
    openGraph: { url:"/verification",  images: [socialPreview("/verification")] },
  title:"Check a CRT certificate or ID | Coast Research Technology"};

const checks=[
  ["certificate","Verify a certificate","Find the certificate number beside the QR code at the bottom left. Check the holder’s name, programme and issue date against the details CRT confirms.","For evidence of skills, ask the holder to share a project and explain their contribution.","Request a certificate check"],
  ["qr-verification","Verify an identity card","Check the photo, name and ID number on the front. Flip the card to find the QR code and compare the number on both sides.","For a student, instructor or staff member, ask CRT to confirm the person’s role and current card status.","Request an ID check"],
  ["profile-verification","Student or staff confirmation","If you don’t have a card, obtain the person’s permission. Tell us who you represent, what you need confirmed and why.","","Request confirmation"],
  ["clients","Client and project references","Name the public project and explain what you need to check. CRT can confirm a business relationship with the client’s permission.","","Request a reference"]
];

export default function VerificationPage(){
  return <main id="main-content" className="min-h-screen bg-slate-50 pb-20 pt-20 text-slate-950">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <header className="max-w-3xl py-12">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-purple-800"><ShieldCheck size={20}/>CRT Verification</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Check a certificate or ID card</h1>
        <p className="mt-5 text-lg leading-8 text-slate-700">Scan a QR code or use the examples below to find the details you need. Our team can also help if a code is missing or damaged.</p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-purple-800">
          <a href="#certificate">Certificate sample ↓</a><a href="#qr-verification">Student and staff IDs ↓</a>
        </div>
      </header>
      <CardScanner/>
      <div className="grid gap-6 md:grid-cols-2">
        {checks.map(([id,title,body,detail,link],i)=><section key={id} id={id} className={"scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 "+(i<2?"grid items-center gap-7 md:col-span-2 lg:grid-cols-[.85fr_1.15fr]":"")}>
          <div>
            <p className="text-sm font-bold tracking-widest text-purple-800">0{i+1}</p>
            <h2 className="my-4 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
            <p className="leading-7 text-slate-700">{body}</p>
            {detail&&<p className="mt-4 leading-7 text-slate-700">{detail}</p>}
            <a href={"/contact?inquiry=verification&check="+id+"#start-conversation"} className="mt-6 inline-flex items-center gap-2 font-semibold text-purple-800">{link}<ArrowRight size={17}/></a>
          </div>
          {i<2&&<Samples certificate={i===0}/>}
        </section>)}
      </div>
      <section className="my-10 max-w-3xl">
        <h2 className="text-2xl font-semibold">Keep personal records private</h2>
        <p className="mt-3 leading-7 text-slate-700">A QR code alone cannot prove identity. Check the destination before opening any link. Stop if a page requests a password. CRT has no public name search.</p>
        <p className="mt-3 leading-7 text-slate-700">Describe the issue first. Leave names, ID photos and credential numbers out of the enquiry. If our team needs more information, we’ll explain how to share it privately.</p>
      </section>
      <section className="rounded-2xl bg-purple-100 p-7 sm:p-10">
        <h2 className="mb-5 text-2xl font-semibold">Need help with verification?</h2>
        <Action href="/contact?inquiry=verification#start-conversation">Request verification support</Action>
      </section>
    </div>
  </main>
}
