import Image from "next/image";
import MediaFilm from "@/components/MediaFilm";

const covers: Record<string, { image: string; video?: string }> = {
  "coast-infrastructure-systems": { image: "coast-infrastructure-hero" },
  dailyclose: { image: "dailyclose" },
  padeespace: { image: "padeespace", video: "padeespace" },
  asancha: { image: "asancha-hero-two-passes-poster", video: "asancha-hero-two-passes" },
  "techedu-solution": { image: "techedu-hero-01-05-poster", video: "techedu-hero-01-05" },
  "noornest-cleaning": { image: "noornest-hero-loop-poster", video: "noornest-hero-loop" },
  sharpcredit: { image: "sharpcredit-ussd-cover" },
  "sparkling-wave": { image: "sparkling-wave-hero" },
  "hysync-global": { image: "hysync-global-hero" },
  "conceptual-integrated-consulting": { image: "cicl-hero" },
  coastlink24: { image: "coastlink24-hero" },
};

const previews: Record<string,string> = {
  asancha: "The Asancha homepage introduces property search and matching for buyers and investors.",
  "techedu-solution":"TechEdu Solution introduces its education and career services.",
  "noornest-cleaning":"Noornest presents its cleaning services and how to request a quote.",
  padeespace:"PadeeSpace introduces a community where students can connect and learn together.",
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
  const cover = covers[slug];
  if (!cover) return null;
  const poster = "/media/projects/" + cover.image + ".webp";
  if (detail && cover.video) {
    return <figure className="mx-auto max-w-4xl"><MediaFilm film={{
      ratio: ({ asancha:"1280 / 588", "techedu-solution":"1280 / 594", "noornest-cleaning":"1280 / 582", padeespace:"1440 / 860" } as Record<string,string>)[slug],
      src: "/media/projects/" + cover.video + ".mp4", poster, label: title + " website preview",
    }} /><figcaption className="text-sm leading-6">{previews[slug]}</figcaption></figure>;
  }
  return <div className={detail ? "relative mx-auto mt-8 aspect-video max-w-4xl" : "relative mb-5 aspect-video w-full"}>
    <Image src={poster} alt={detail ? (previews[slug] || title) : ""} fill
      sizes={detail ? "(min-width: 1024px) 896px, 90vw" : "(min-width: 1024px) 520px, 90vw"}
      className="rounded-lg object-contain" />
  </div>;
}
