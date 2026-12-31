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

export default function ProjectMedia({slug, title, detail = false}: {
  slug: string; title: string; detail?: boolean;
}) {
  const cover = covers[slug];
  if (!cover) return null;
  const poster = "/media/projects/" + cover.image + ".webp";
  if (detail && cover.video) {
    return <div className="mx-auto max-w-4xl"><MediaFilm film={{
      ratio: ({ asancha:"1280 / 588", "techedu-solution":"1280 / 594", "noornest-cleaning":"1280 / 582", padeespace:"1440 / 860" } as Record<string,string>)[slug],
      src: "/media/projects/" + cover.video + ".mp4", poster, label: title + " website preview",
    }} /></div>;
  }
  return <div className={detail ? "relative mx-auto mt-8 aspect-video max-w-4xl" : "relative mb-5 aspect-video w-full"}>
    <Image src={poster} alt={detail ? title + " project preview" : ""} fill
      sizes={detail ? "(min-width: 1024px) 896px, 90vw" : "(min-width: 1024px) 520px, 90vw"}
      className="rounded-lg object-contain" />
  </div>;
}
