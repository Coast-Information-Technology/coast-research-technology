import CourseSchema from "@/components/CourseSchema";
import {socialPreview} from "@/lib/share-image";
import AcceleratorPage from "@/components/AcceleratorPage";
import { acceleratorList } from "@/lib/training-links";

const track = acceleratorList.find(a=>a.slug==="software-testing-qa")!;
export const metadata = {
  twitter: {card:"summary_large_image" as const,images:[socialPreview("/training/accelerators/software-testing-qa")]},
    openGraph: { url:"/training/accelerators/software-testing-qa",  images: [socialPreview("/training/accelerators/software-testing-qa")] },
  
  title: track.title+" Accelerator in Ibadan | CRT",
  description: track.summary+" Three months of in-person training in Ibadan. A practical entry assessment is required.",
  alternates:{canonical:"/training/accelerators/"+track.slug}
};
export default function Page(){
  return <><CourseSchema name={track.title+" Accelerator"} path={metadata.alternates.canonical} description={track.summary} months={3}/><AcceleratorPage track={{...track,...{
  "entry": "You should be comfortable using web applications, following written requirements and explaining the difference between expected and actual results.",
  "task": "Read a booking rule, reproduce a problem and describe the steps another person would follow to see it. Explain how your checks would change if cancellations were allowed.",
  "skills": [
    "Turn requirements into test cases for everyday use, mistakes and unusual situations.",
    "Record clear steps, expected results and evidence that a developer can use to reproduce a fault.",
    "Retest changes and check that related features still work."
  ],
  "project": "Booking application quality review",
  "brief": "Test a practice booking application for duplicate reservations, cancellations and unavailable dates. Present a test plan, defect reports and retest results, then explain which issues still affect customers.",
  "alternative": "software-development",
  "long": "Software Development"
}}}/></>;
}
