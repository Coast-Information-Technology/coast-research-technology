// app/book-visit/page.tsx
// Review-only office appointment journey.
import AccessPreview from "@/components/AccessPreview";
export const metadata={title:"Book an office visit | CRT",robots:{index:false}};
export default function VisitPage(){return <AccessPreview initial="visit"/>}
