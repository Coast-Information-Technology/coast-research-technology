import Image from "next/image";
import CardScanner from "./CardScanner";
import { Action } from "@/components/home/HomeUI";

export const metadata = { title: "Check a CRT certificate or ID | Coast Research Technology" };

const checks = [
  ["certificate", "Certificates and skills", "Find the certificate reference and programme name. Ask CRT to check the issue status. If you need to assess skills, ask the holder for a project they have chosen to share."],
  ["qr-verification", "Student, instructor and staff IDs", "Ask the holder to present their CRT card. Scan its QR code with your camera and check the destination before opening it. If a CRT record is available, compare the displayed name, role and card status with the card. If anything differs, contact CRT."],
  ["profile-verification", "Student or staff confirmation", "Without a card, explain who you represent, what you need confirmed and why. Obtain the person’s permission. CRT will advise how to provide a reference privately and review the request before sharing any details."],
  ["clients", "Client and project references", "For a business reference, tell us which public project you are asking about and why. CRT can confirm a client relationship only with the client’s permission."]
];

const guides: Record<string, { src: string; alt: string }> = {
  certificate: {
    src: "/media/verification/certificate-reference-guide.webp",
    alt: "Sample certificate reference guide highlighting the programme name and certificate reference. Not a valid credential.",
  },
  "qr-verification": {
    src: "/media/verification/id-reference-guide.webp",
    alt: "Sample student, instructor and staff IDs highlighting the printed ID reference and scan area. No working identifiers.",
  },
};

export default function VerificationPage() {
  return (
    <main id="main-content" className="bg-slate-50 pb-20 pt-20 text-slate-950">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl py-12">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-800">CRT verification</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">What would you like to check?</h1>
          <p className="mt-5 text-lg leading-8 text-slate-700">Use the QR code printed on your certificate or ID card. If the code is missing or damaged, ask CRT for help.</p>
        </div>
        <CardScanner/>
        <div className="grid gap-5 md:grid-cols-2">
          {checks.map(([id, title, body], i) => {
            const guide = guides[id];
            return (
              <article key={id} id={id} className={`scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7 ${guide ? "md:col-span-2 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-8" : ""}`}>
                <div>
                  <span className="text-sm font-bold text-purple-700">0{i+1}</span>
                  <h2 className="my-3 text-xl font-semibold">{title}</h2>
                  <p className="leading-7 text-slate-700">{body}</p>
                  <a href={"/contact?inquiry=verification&check="+id+"#start-conversation"} className="mt-4 inline-block font-semibold text-purple-800">Ask about this check →</a>
                </div>
                {guide && (
                  <figure className="mt-6 min-w-0 overflow-hidden rounded-xl border border-purple-200 bg-purple-50 lg:mt-0">
                    <a href={guide.src} target="_blank" rel="noopener noreferrer" className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-purple-700" aria-label={"View full-size reference guide for " + title}>
                      <Image src={guide.src} alt={guide.alt} width={1200} height={760} sizes="(max-width: 1023px) 90vw, 640px" unoptimized className="block h-auto w-full" />
                    </a>
                    <figcaption className="border-t border-purple-200 px-4 py-2 text-xs text-purple-800">Reference guide · Select to view full size</figcaption>
                  </figure>
                )}
              </article>
            );
          })}
        </div>
        <div className="mt-8 rounded-2xl bg-purple-100 p-7">
          <h2 className="text-xl font-semibold">Keep personal records private</h2>
          <p className="my-4 max-w-3xl leading-7">There is no public name search. A QR code alone does not prove identity. If a link fails or asks for a password, stop and contact CRT. Describe the issue first. If we need a document or reference number, our team will email you with instructions.</p>
          <Action href="/contact?inquiry=verification#start-conversation">Request verification support</Action>
        </div>
      </div>
    </main>
  );
}
