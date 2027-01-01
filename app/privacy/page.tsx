import PolicyPage from "@/components/PolicyPage";
import {socialPreview} from "@/lib/share-image";
const title="Privacy notice";
const lead="How Coast Research Technology (CRT) handles information when you use this website or ask us to contact you.";
export const metadata={title:title+" | CRT",description:lead,alternates:{canonical:"/privacy"},twitter: {card:"summary_large_image" as const,images:[socialPreview("/privacy")]},
    openGraph: { url:"/privacy", images:[socialPreview("/privacy")]}};
const sections=[
  [
    "What we collect",
    "When you send a form, we receive your name, email address, message and the details you enter about your request. These may include a phone number, organisation, project budget, training interests or preferred appointment time. Optional fields can be left blank. Without contact details, we cannot reply."
  ],
  [
    "Why we use it",
    "We use your details to respond to your enquiry, arrange visits, discuss projects or training, and handle verification or recruitment requests. We rely on your permission to contact you and, where applicable, on steps you ask us to take before an agreement. We use technical records to keep the site working and investigate misuse."
  ],
  [
    "Who handles the information",
    "Your request goes to the relevant CRT team. Netlify hosts this website and processes form submissions. Email providers help deliver messages. These services may process information outside Nigeria. Ask us about the safeguards that apply to your request."
  ],
  [
    "Your device and external services",
    "The site remembers your colour theme in your browser. Hosting services may receive network and device information such as your IP address. The map on Contact loads from Google. Social, portfolio and messaging links open services that apply their own privacy practices."
  ],
  [
    "How long information is needed",
    "How long a record is needed depends on the request, any ongoing relationship and applicable accounting or legal obligations. Contact us if you want to know whether your enquiry is still held or to request deletion."
  ],
  [
    "Your choices",
    "Email us to request access, correction, deletion, restriction or a copy of your information, to object to processing or to withdraw permission for future contact. We may need to confirm your identity. You can also raise a concern with the Nigeria Data Protection Commission."
  ],
  [
    "Protect your details",
    "Do not send passwords, one-time codes, bank card details, private client records or ID photographs in an enquiry. For verification, describe the issue first. We will explain how to share any necessary evidence."
  ]
];
export default function Page(){return <PolicyPage title={title} lead={lead} sections={sections} />}
