import CourseSchema from "@/components/CourseSchema";
import {socialPreview} from "@/lib/share-image";
import AcceleratorPage from "@/components/AcceleratorPage";
import { acceleratorList } from "@/lib/training-links";

const track = acceleratorList.find(a=>a.slug==="sql-database-design")!;
export const metadata = {
  twitter: {card:"summary_large_image" as const,images:[socialPreview("/training/accelerators/sql-database-design")]},
    openGraph: { url:"/training/accelerators/sql-database-design",  images: [socialPreview("/training/accelerators/sql-database-design")] },
  
  title: track.title+" Accelerator in Ibadan | CRT",
  description: track.summary+" Three months of in-person training in Ibadan. A practical entry assessment is required.",
  alternates:{canonical:"/training/accelerators/"+track.slug}
};
export default function Page(){
  return <><CourseSchema name={track.title+" Accelerator"} path={metadata.alternates.canonical} description={track.summary} months={3}/><AcceleratorPage track={{...track,...{
  "entry": "You should understand records, unique identifiers and how information in different tables relates. You should be able to spot duplicate or missing records.",
  "task": "Organise a sample order sheet into customers, orders and payments. Explain how you would distinguish customers with the same name and handle a second payment on an order.",
  "skills": [
    "Translate business rules into tables, relationships and constraints.",
    "Write SQL queries that join records and summarise activity without double counting.",
    "Check data quality and test the design against returns, corrections and unusual transactions."
  ],
  "project": "Inventory and reorder database",
  "brief": "Build a database for a shop with incoming deliveries, sales and returns. Produce a stock movement report and show which products need reordering. Explain how your design prevents duplicate entries.",
  "alternative": "database-administration",
  "long": "Database Administration"
}}}/></>;
}
