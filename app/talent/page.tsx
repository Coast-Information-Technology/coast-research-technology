import { socialPreview } from "@/lib/share-image";
import Directory from "./Directory";
import Panels from "./Panels";
import styles from "./panels.module.css";

const title = "Find Developers, Designers and Analysts in Nigeria | CRT Talent";
const description =
  "Explore the skills and project contributions of developers, designers and analysts in Nigeria. Check availability and ask CRT to introduce you to talent for your team.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/talent" },
  twitter: {card:"summary_large_image" as const,images:[socialPreview("/talent")]},
    openGraph: {
    title,
    description,
    url: "/talent",
    type: "website",
    images: [socialPreview("/talent")],
  },
};

export default function Page({searchParams}:{searchParams?:{page?:string}}) {
  return (
    <main id="main-content" className="min-h-screen bg-slate-50 text-slate-950">
      <section
        className={styles.aboutHero + " px-6 pb-24 pt-36 md:pt-40 lg:px-8"}
        aria-labelledby="talent-title"
      >
        <div className={styles.aboutHeroContent + " mx-auto max-w-6xl"}>
          <p
            className={
              styles.aboutEyebrow +
              " text-xs font-bold uppercase tracking-[0.22em]"
            }
          >
            CRT Talent
          </p>
          <h1
            id="talent-title"
            className="my-6 max-w-xl text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl"
          >
            Find talent for your team
          </h1>
          <p className={styles.aboutLead + " max-w-lg text-lg leading-8"}>
            See what each person built, the problem they helped solve and the
            skills they used. Check their availability or tell us who you need.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
            <a
              className={styles.aboutPrimary + " rounded-lg px-5 py-4"}
              href="#profiles"
            >
              Explore profiles <span aria-hidden="true">↓</span>
            </a>
            <a
              className={styles.aboutSecondary + " rounded-lg border px-5 py-4"}
              href="/contact?inquiry=talent#start-conversation"
            >
              Request talent <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <Panels />
      </section>
      <div
        id="profiles"
        tabIndex={-1}
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-12"
      >
        <Directory requested={Number(searchParams?.page)} />
        <a
          className="mt-7 inline-block font-semibold text-purple-800"
          href="/contact?inquiry=talent#start-conversation"
        >
          Request talent →
        </a>
      </div>
    </main>
  );
}
