import { videos, watchPath } from "@/lib/videos";
import Image from "next/image";
import MediaFilm from "@/components/MediaFilm";

const covers: Record<string, { image: string }> = {
  "coast-infrastructure-systems": { image: "coast-infrastructure-hero" },
  "esport-engine": {image:"esport-engine"},
  hairxquisites: {image:"hairxquisites"},
  ticp: {image:"ticp"},
  servicexpress: { image: "servicexpress" },
  "circleup": {image:"circleup"},
  "frontend-resilience-lab": {image:"frontend-resilience-lab"},
  "computer-care-system": {image:"computer-care-system"},
  "responsive-web-application-development": {image:"responsive-web-application-development"},
  boardflow: { image:"boardflow" },
  stocktrace: { image:"stocktrace" },
  "sharpcredit-architecture": { image:"sharpcredit-architecture" },
  dailyclose: { image: "dailyclose" },
  sharpcredit: { image: "sharpcredit-ussd-cover" },
  "sparkling-wave": { image: "sparkling-wave-hero" },
  "hysync-global": { image: "hysync-global-hero" },
  "conceptual-integrated-consulting": { image: "cicl-hero" },
  coastlink24: { image: "coastlink24-hero" },
};

const previews: Record<string,string> = {
  "responsive-web-application-development":"Illustration of one layout adapting to desktop, tablet and phone screens",
  "esport-engine":"ESPORT ENGINE football homepage with match centre and fantasy team links",
  hairxquisites:"HairXquisites hair care storefront and services",
  ticp:"TICP dashboard with token rankings and market figures",
  asancha: "The Asancha homepage introduces property search and matching for buyers and investors.",
  "techedu-solution":"TechEdu Solution introduces its education and career services.",
  "noornest-cleaning":"Noornest presents its cleaning services and how to request a quote.",
  padeespace:"PadeeSpace introduces a community where students can connect and learn together.",
  servicexpress:"ServiceXpress provider dashboard showing earnings, active requests and wallet balance",
  boardflow:"BoardFlow calendar comparing confirmed and proposed billboard bookings in Ibadan",
  stocktrace:"StockTrace dashboard showing branch inventory and low stock alerts",
  "sharpcredit-architecture":"Conceptual diagram linking a payment to verification, bank updates and reconciliation",
  dailyclose:"DailyClose sales reconciliation homepage for small businesses",
  "coast-infrastructure-systems":"Coast Infrastructure Systems homepage featuring power and security services",
  sharpcredit:"SharpCredit mobile lending service using USSD",
  "sparkling-wave":"Sparkling Wave financial products and credit services",
  "hysync-global":"Hysync Global logistics services and quotation requests",
  "conceptual-integrated-consulting":"Conceptual Integrated Consulting HR and training services",
  coastlink24:"CoastLink24 lending and payroll services"
};

export default function ProjectMedia({slug, title, detail = false}: {
  slug: string; title: string; detail?: boolean;
}) {
  const v = videos.find(item => item.related === "/projects/" + slug);
  const poster = v?.poster ?? (covers[slug] ? "/media/projects/" + covers[slug].image + ".webp" : "");
  if (!poster) return null;
  if (detail && v) {
    return <figure className="mx-auto max-w-4xl">
      <MediaFilm film={{ratio:v.width+" / "+v.height,src:v.src,poster,label:title+" website preview"}}/>
      <figcaption className="text-sm leading-6">{previews[slug] || v.name}{" "}
        <a href={watchPath(v)} className="inline-block font-semibold underline underline-offset-4">View video details</a>
      </figcaption>
    </figure>;
  }
  return <div className={detail ? "relative mx-auto mt-8 aspect-video max-w-4xl" : "relative mb-5 aspect-video w-full"}>
    <Image src={poster} alt={detail ? (previews[slug] || title) : ""} fill
      sizes={detail ? "(min-width: 1024px) 896px, 90vw" : "(min-width: 1024px) 520px, 90vw"}
      className="rounded-lg object-contain" />
  </div>;
}
