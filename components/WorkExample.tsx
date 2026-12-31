import { ArrowRight, BarChart3, BrainCircuit, Code2, Database, FileText, Globe, Layers, Monitor, Server, ShieldCheck, Smartphone, Users, CheckCircle } from "lucide-react";

const symbols = { chart:BarChart3, brain:BrainCircuit, code:Code2, data:Database, file:FileText, world:Globe, stack:Layers, screen:Monitor, server:Server, shield:ShieldCheck, phone:Smartphone, people:Users, done:CheckCircle };
type Step = [keyof typeof symbols, string];
const examples: Record<string,[string,Step,Step,Step]> = {
  "software-development":["Placing an order",["screen","Checkout"],["code","Check stock"],["data","Save order"]],
  "data-analytics":["Reconciling daily sales",["file","Receipts"],["data","Match sales"],["chart","Report gaps"]],
  "cyber-security":["Investigating a sign-in",["server","Access logs"],["shield","Review alert"],["done","Secure account"]],
  "data-science-ai":["Forecasting demand",["data","Past orders"],["brain","Train model"],["chart","Test forecast"]],
  "database-administration":["Testing recovery",["data","Backup"],["server","Restore copy"],["done","Verify records"]],
  "mobile-development":["Working offline",["phone","Save draft"],["stack","Sync changes"],["done","Confirm upload"]],
  "software-testing-qa":["Testing a fix",["screen","Repeat fault"],["code","Test fix"],["done","Check workflow"]],
  "sql-database-design":["Designing an order record",["people","Customer"],["file","Order"],["stack","Line items"]],
  "website-development":["Requesting a quote",["world","Service page"],["file","Enquiry"],["people","Sales team"]],
  "web-application-development":["Booking a visit",["screen","Choose slot"],["server","Check dates"],["done","Confirm visit"]],
  "mobile-app-development":["Tracking a delivery",["phone","Scan parcel"],["server","Update status"],["people","Notify buyer"]],
  "ussd-application-development":["Checking a balance",["phone","Dial code"],["stack","Choose option"],["file","View balance"]],
  "business-systems":["Approving a purchase",["file","Request"],["people","Review"],["data","Audit record"]],
  "enterprise-software-development":["Managing branch stock",["stack","Branch stock"],["server","Consolidate"],["chart","Group report"]],
  "api-development-integration":["Confirming a payment",["server","Provider"],["shield","Verify status"],["data","Update order"]],
  "business-automation":["Following up invoices",["file","Due invoice"],["code","Check status"],["people","Send reminder"]],
  "ai-solutions":["Sorting support requests",["file","New ticket"],["brain","Suggest team"],["people","Agent review"]],
  "software-maintenance":["Resolving a fault",["server","Read logs"],["code","Test repair"],["chart","Monitor"]],
  "database-design":["Connecting records",["people","Customer"],["file","Invoice"],["data","Payment"]],
  "cloud-infrastructure-deployment":["Releasing an update",["code","Build"],["shield","Run checks"],["server","Deploy"]],
  "architecture":["How an order reaches the business",["phone","Customer app"],["server","Order service"],["data","Order records"]]
};

export default function WorkExample({slug}:{slug:string}) {
  const sample=examples[slug];
  if (!sample) return null;
  const [title,...steps]=sample;
  return <figure className="my-5 rounded-xl border border-purple-300/30 bg-slate-950 p-4 text-white">
    <figcaption className="mb-4 text-sm font-semibold text-purple-200">{title}</figcaption>
    <ol className="grid grid-cols-3 gap-3">
      {steps.map(([key,label],i)=>{
        const Icon=symbols[key];
        return <li key={label} className="relative flex flex-col items-center gap-2 text-center text-xs leading-5">
          <span className="rounded-lg bg-purple-900 p-2 text-purple-100"><Icon size={21} aria-hidden="true"/></span>
          {i<2 && <ArrowRight className="absolute -right-4 top-2 text-purple-300" size={18} aria-hidden="true"/>}
          {label}
        </li>;
      })}
    </ol>
  </figure>;
}
