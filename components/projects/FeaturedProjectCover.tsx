import Image from "next/image";

const covers: Record<string, { src: string; height: number; alt: string }> = {
  asancha: { src: "/media/projects/asancha-hero-two-passes-poster.webp", height: 588, alt: "Asancha public homepage" },
  "techedu-solution": { src: "/media/projects/techedu-hero-01-05-poster.webp", height: 594, alt: "TechEdu Solution public homepage" },
  sharpcredit: { src: "/media/projects/sharpcredit-ussd-cover.webp", height: 589, alt: "SharpCredit USSD lending project cover" },
};

export default function FeaturedProjectCover({ slug }: { slug: string }) {
  const cover = covers[slug];
  if (!cover) return null;
  return (
    <div className="mb-5 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
      <Image
        src={cover.src}
        alt={cover.alt}
        width={1280}
        height={cover.height}
        sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 380px"
        unoptimized
        className="block aspect-[1280/594] h-auto w-full object-contain"
      />
    </div>
  );
}
