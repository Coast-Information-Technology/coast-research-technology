import { withSocialPreview, socialOriginForRequest } from "@/lib/social-preview";
import { headers } from "next/headers";
import {getServicePrices} from "@/lib/service-pricing";
import {serviceFor,projectService} from "@/lib/engineering";
import {diplomas,accelerators} from "@/lib/training-links";
import {findPerson} from "@/lib/talent";
import Link from "next/link";
import { projectBySlug } from "@/lib/projects-data";
import Enquiry from "./Enquiry";
import ReceptionFilm from "./ReceptionFilm";

export function generateMetadata() {
  const request = headers();
  return withSocialPreview({title: "Contact CRT | Training, projects and appointments"}, "contact", "Contact CRT", "/contact/", socialOriginForRequest(request.get("x-forwarded-host"), request.get("x-nf-original-host"), request.get("host")));
}

const topics = [
  ["training","Training and admissions","Choose a programme, ask about fees or plan your first class."],
  ["engineering","Discuss a project","Compare starting prices and describe what you want to build."],
  ["talent","Request talent","Tell us about the role and skills you need."],
  ["verification","Verification support","Request a private check or get help with a credential."],
  ["partnership","Partnerships","Propose a collaboration, event or training initiative."],
  ["siwes","IT and SIWES","Check industrial training fees, attendance requirements and placement dates."],
  ["general","General enquiry","Ask a question or get help choosing where to start."]
];

export default async function Contact({searchParams}: {searchParams:{inquiry?:string;project?:string;person?:string;type?:string;service?:string;program?:string;check?:string}}) {
  const [topic,title] = topics.find(([id])=>id===(searchParams.inquiry||searchParams.type)) || topics[topics.length-1];
  const selected=topic==="talent" ? findPerson(searchParams.person) : undefined;
  const person=selected?.status==="Unavailable" ? undefined : selected;
  const heading=topic==="training" && searchParams.type==="application" ? "Start your admission enquiry" : person ? "Contact "+person.name+" through CRT" : title;
  const example = topic==="engineering" && searchParams.project ? projectBySlug(searchParams.project)?.name : undefined;
  const selectedService=topic==="engineering" ? serviceFor(searchParams.service)||serviceFor(example?projectService(searchParams.project!):undefined) : undefined;
  const prices=topic==="engineering"?await getServicePrices():{};
  const programme=topic==="training"?[...diplomas,...accelerators].find(([slug])=>slug===searchParams.program)?.[1]:undefined;
  const check=topic==="verification"?[["certificate","Certificate and skills"],["qr-verification","ID card"],["profile-verification","Student or staff confirmation"],["clients","Client or project reference"]].find(([id])=>id===searchParams.check)?.[1]:undefined;
  return (
    <main id="main-content" className="bg-slate-50 pb-16 pt-20 text-slate-950">
      <header className="bg-purple-950 px-6 py-14 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-200">Contact Coast Research Technology</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">What would you like to achieve?</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-purple-100">Choose a topic to start a conversation, or arrange a visit to our office in Ibadan.</p>
          <div className="mt-7 flex flex-wrap items-center gap-6 font-semibold">
            <a className="rounded-lg bg-white px-5 py-3 text-purple-950" href="#enquiries">Start a conversation ↓</a>
            <a href="#appointments">Request an appointment →</a>
            <a href="#contact-options">Contact options →</a>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6">
        <section id="enquiries" className="scroll-mt-20 py-12">
          <h2 className="mb-6 text-3xl font-semibold">How can we help?</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map(([id,label,description])=>(
              <Link key={id} href={"/contact?inquiry="+id+"#start-conversation"} aria-current={topic===id?"true":undefined}
                className={"rounded-xl border p-5 hover:border-purple-700 "+(topic===id?"border-purple-700 bg-purple-50":"border-slate-200 bg-white")}>
                <span className="font-bold text-purple-900">{label} →</span>
                <span className="mt-2 block leading-6 text-slate-600">{description}</span>
              </Link>
            ))}
          </div>
        </section>
        <section id="start-conversation" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 md:p-9">
          <a href="#enquiries" className="text-sm font-semibold text-purple-800">↑ Change topic</a>
          <h2 className="my-4 text-3xl font-semibold">{heading}</h2>
          <Enquiry key={[heading,example,selectedService?.slug,programme,check].join(":")} initial={selectedService?.slug} prices={prices} preset={programme||check} topic={person?"introduction":topic} title={heading} person={person?.name} example={example}/>
        </section>
        <section id="contact-options" className="scroll-mt-24 py-12">
          <h2 className="text-3xl font-semibold">Speak with us directly</h2>
          <p className="my-4 leading-7">Monday to Friday, 10 am to 4 pm WAT, excluding public holidays. Allow one business day for a reply. Technical proposals may need more time.</p>
          <div className="flex flex-wrap gap-5 break-all font-semibold text-purple-800 underline underline-offset-4">
            <a href="https://wa.me/2348072991328">Chat on WhatsApp</a>
            <a href="tel:+2348072991328">+234 807 299 1328</a>
            <a href="mailto:hello@coastresearchtechnology.com">hello@coastresearchtechnology.com</a>
          </div>
        </section>
        <section id="appointments" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 md:p-9">
          <h2 className="mb-4 text-3xl font-semibold">Request an appointment</h2>
          <p className="mb-5">Suggest a weekday during office hours. Please wait for CRT to confirm your visit before travelling.</p>
          <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-start">
            <div className="order-2 min-w-0 lg:order-1">
              <Enquiry key={programme} preset={programme?"Admissions discussion — "+programme:undefined} topic="appointment" title="Appointment request"/>
            </div>
            <div className="order-1 min-w-0 lg:order-2">
              <ReceptionFilm />
              <div className="mt-6 hidden lg:block">
                <h3 className="text-xl font-semibold tracking-tight text-slate-950">A Warm Welcome Awaits You</h3>
                <p className="mt-3 leading-7 text-slate-700">Our reception area is designed to make every visit to Coast Research Technology comfortable and welcoming, whether you’re here for training, a consultation, or a business meeting.</p>
              </div>
            </div>
          </div>
        </section>
        <section id="location" className="scroll-mt-24 py-12">
          <h2 className="text-3xl font-semibold">Find CRT in Ibadan</h2>
          <p className="my-4">Bring any relevant documents and your appointment confirmation.</p>
          <a className="font-semibold text-purple-800" href="https://www.google.com/maps/dir/?api=1&destination=Coast+Research+Technology+Ibadan+Nigeria">Get directions →</a>
          <iframe title="CRT office in Ibadan" className="mt-5 h-72 w-full rounded-2xl" loading="lazy" src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15825.64383068179!2d3.8716554!3d7.4196884!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10398d7fb999f27b%3A0xeb0ad645e4453680!2sCoast%20Research%20Technology%20-Best%20software%20engineering%20company%20%7C%20Best%20software%20company%20in%20ibadan%20%7C%20Top%20computer%20training%20school!5e0!3m2!1sen!2sng!4v1723323828230"/>
        </section>
        <div className="rounded-2xl bg-purple-950 p-8 text-white">
          <h2 className="text-2xl font-semibold">Still unsure where to start?</h2>
          <p className="my-3">Describe your goal in your own words. We’ll help you choose the next step.</p>
          <Link className="font-semibold underline" href="/contact?inquiry=general#start-conversation">Ask CRT →</Link>
        </div>
      </div>
    </main>
  );
}
