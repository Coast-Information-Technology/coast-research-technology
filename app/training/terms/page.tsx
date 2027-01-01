import PolicyPage from "@/components/PolicyPage";
import {socialPreview} from "@/lib/share-image";
const title="Training terms";
const lead="What to expect when applying for and attending a CRT programme in Ibadan.";
export const metadata={title:title+" | CRT",description:lead,alternates:{canonical:"/training/terms"},twitter: {card:"summary_large_image" as const,images:[socialPreview("/training/terms")]},
    openGraph: { url:"/training/terms", images:[socialPreview("/training/terms")]}};
const sections=[
  [
    "Before you enrol",
    "Discuss your goals and entry requirements with admissions in person. Professional programmes run for seven months. Accelerators run for three months and require prior skills and a practical entry assessment. Confirm your programme, timetable, start date and fees before paying."
  ],
  [
    "Attendance and equipment",
    "Classes take place in person on weekdays. Bring your own working laptop, attend scheduled sessions and allow time for assignments and practice. Contact admissions early if your circumstances change."
  ],
  [
    "Payment and access",
    "Agree on a payment plan and due dates with admissions. Keep your receipts and activation code private. Ask admissions about access while online activation is paused."
  ],
  [
    "Practical assessment",
    "Students demonstrate capability through assignments, project work and review. Submit your own work, acknowledge collaborators and make requested corrections. Confirm the assessment and certificate requirements for your specific programme with your instructor."
  ],
  [
    "Learning materials and projects",
    "Public outlines summarise the programme. Detailed assignments and project briefs are for enrolled students. Protect confidential material and obtain permission before publishing work that includes other people’s data or client information."
  ],
  [
    "After training",
    "Completing a programme does not guarantee employment, placement or an introduction to an employer. Ask CRT about portfolio publication and recruitment opportunities."
  ]
];
export default function Page(){return <PolicyPage title={title} lead={lead} sections={sections} />}
