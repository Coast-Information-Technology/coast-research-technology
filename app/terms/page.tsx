import PolicyPage from "@/components/PolicyPage";
import {socialPreview} from "@/lib/share-image";
const title="Website terms";
const lead="Use this website to explore CRT’s work, compare programmes and request help from our team.";
export const metadata={title:title+" | CRT",description:lead,alternates:{canonical:"/terms"},twitter: {card:"summary_large_image" as const,images:[socialPreview("/terms")]},
    openGraph: { url:"/terms", images:[socialPreview("/terms")]}};
const sections=[
  [
    "Enquiries and appointments",
    "A successful submission means the website received your request. Wait for a reply before travelling, starting work or making a payment. A visit request does not reserve a place on a programme."
  ],
  [
    "Projects and prices",
    "Project examples describe individual engagements. A service starting price is an estimate. Scope, third-party charges, timelines and support depend on the written proposal agreed for your project."
  ],
  [
    "Profiles and verification",
    "Request introductions through CRT and respect the availability shown on profiles. Sample certificates and identity cards illustrate the verification process. They are invalid as credentials. Ask CRT to confirm a record before relying on it."
  ],
  [
    "Using this site",
    "Use accurate information and only submit information you are authorised to share. Do not impersonate anyone, misuse credentials, harvest profiles or interfere with the service. Contact CRT for permission before reusing its materials beyond what the law permits."
  ],
  [
    "External websites",
    "Projects and social accounts may link to other providers. Their own terms and privacy practices apply when you visit them. These website terms do not limit rights provided by applicable law."
  ]
];
export default function Page(){return <PolicyPage title={title} lead={lead} sections={sections} />}
