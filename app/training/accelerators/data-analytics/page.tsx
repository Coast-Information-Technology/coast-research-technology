import CourseSchema from "@/components/CourseSchema";
import {shareImage} from "@/lib/share-image";
import AcceleratorPage from "@/components/AcceleratorPage";
import { acceleratorList } from "@/lib/training-links";

const track = acceleratorList.find(a=>a.slug==="data-analytics")!;
export const metadata = {
  openGraph: { url:"/training/accelerators/data-analytics",  images: [shareImage("/media/social/accelerator-data-analytics.png")] },
  
  title: track.title+" Accelerator in Ibadan | CRT",
  description: track.summary+" Three months of in-person training in Ibadan. A practical entry assessment is required.",
  alternates:{canonical:"/training/accelerators/"+track.slug}
};
export default function Page(){
  return <><CourseSchema name={track.title+" Accelerator"} path={metadata.alternates.canonical} description={track.summary} months={3}/><AcceleratorPage track={{...track,...{
  "entry": "You should already work comfortably with spreadsheet formulas, filters, percentages and totals.",
  "task": "Clean a short sales sheet, identify a duplicate entry and explain why two totals disagree. Recalculate the result when a sale is cancelled.",
  "skills": [
    "Clean and combine spreadsheets in Excel and Power Query.",
    "Build a Power BI report that compares sales by month, product and location.",
    "Check the figures against the source records and explain which changes deserve attention."
  ],
  "project": "Sales performance dashboard",
  "brief": "A retailer’s revenue is growing, but one branch is losing sales. Build an interactive report, check your totals and present a short recommendation backed by the data.",
  "alternative": "data-analytics",
  "long": "Data Analytics"
}}}/></>;
}
