import CourseSchema from "@/components/CourseSchema";
import PracticeExample from "@/components/PracticeExample";
import {shareImage} from "@/lib/share-image";
// app/training/[slug]/page.tsx
// Shared public diploma guide. Only public capability summaries are rendered.
import WorkExample from "@/components/WorkExample";
import {
  Compass,
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  Smartphone,
  Database,
  BarChart3,
  ShieldCheck,
  BrainCircuit,
  Lightbulb,
  CalendarDays,
} from "lucide-react";
import { guides } from "@/lib/programme-guides";
import { feeFor } from "@/lib/programme-fees";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  programBySlug,
  programs,
  trainingPolicy,
} from "@/lib/training-programs";

type Props = { params: { slug: string } };
const base = "https://coastresearchtechnology.com";

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}
export function generateMetadata({ params }: Props): Metadata {
  const program = programBySlug[params.slug];
  if (!program)
    return { title: "Program Not Found | CRT", robots: { index: false } };
  const url = `${base}/training/${program.slug}`;
  const description = `${program.title} training in Ibadan. ${guides[program.slug].lead.split(". ")[0].replace(/\.$/, "")}.`;
  const socialCard = ["cyber-security", "data-analytics", "data-science-ai", "database-administration", "mobile-development", "software-development"].includes(program.slug) ? "training-" + program.slug : "training";
  return {
    title: `${program.title} Training in Ibadan | CRT`,
    description,
    alternates: { canonical: url },
    openGraph: { images: [shareImage(`/media/social/${socialCard}.png`)], 
      title: `${program.title} | Coast Research Technology`,
      description,
      url,
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}
const icons: Record<string, typeof Code2> = {
  "software-development": Code2,
  "mobile-development": Smartphone,
  "database-administration": Database,
  "data-analytics": BarChart3,
  "cyber-security": ShieldCheck,
  "data-science-ai": BrainCircuit,
};
const naira = (n: number) => "₦" + n.toLocaleString("en-NG");
const label = "text-xs font-bold uppercase tracking-[.15em] text-purple-800";
const link =
  "inline-flex items-center gap-2 font-semibold text-purple-800 hover:underline underline-offset-4";
const primary =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800";
const papers = [
  "System Architecture",
  "Database Development",
  "Frontend Development",
  "Backend Development",
  "Full-Stack Development",
];
/** Keep the supporting fee card separate from the nine main sections. */
function Tuition({
  slug,
  visit,
  inquiry,
}: {
  slug: string;
  visit: string;
  inquiry: string;
}) {
  const fee = feeFor(slug);
  return (
    <aside
      id="programme-details"
      aria-label="Programme information and tuition"
      className="scroll-mt-24 self-start overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto"
    >
      <div className="bg-purple-50 p-6">
        <h2 className={label}>Total programme tuition</h2>
        <p className="mt-2 text-3xl font-semibold tracking-tight text-purple-950">
          {fee ? naira(fee.total) : "Ask admissions"}
        </p>
        {fee && (
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex flex-wrap justify-between gap-1">
              <dt>Pay in full</dt>
              <dd className="font-semibold">{naira(fee.total)} once</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-1">
              <dt>2 instalments</dt>
              <dd className="font-semibold">{naira(fee.half)} each</dd>
            </div>
            <div className="border-t border-purple-200 pt-3">
              <dt className="font-semibold">3 instalments</dt>
              <dd className="mt-1">
                {fee.three
                  ? naira(fee.three[0]) +
                    " first, then " +
                    naira(fee.three[1]) +
                    " and " +
                    naira(fee.three[2])
                  : "Confirm amounts with admissions"}
              </dd>
            </div>
          </dl>
        )}
        <Link href="/training/payments" className="mt-4 inline-block text-sm font-semibold underline">Payments and refunds</Link>
      </div>
      <div className="p-6">
        <dl className="space-y-3 text-sm">
          {[
            ["Duration", trainingPolicy.professionalDuration],
            ["Classes", "In person · Ibadan"],
            ["Schedule", "Weekdays only"],
            ["Entry", "Beginners welcome"],
            ["Equipment", "Personal laptop"],
            ["Assessment", "Assignments & projects"],
            [
              "Certification",
              slug === "software-development"
                ? "Multiple awards available"
                : "CRT certificate",
            ],
          ].map(([title, value]) => (
            <div className="flex justify-between gap-4" key={title}>
              <dt className="text-slate-600">{title}</dt>
              <dd className="text-right font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <Link href={visit} className={primary + " mt-6 w-full"}>
          <CalendarDays size={18} aria-hidden />
          Book an Office Visit
        </Link>
        <Link
          className={link + " mt-4 w-full justify-center text-sm"}
          href={inquiry}
        >
          Ask About This Programme <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </aside>
  );
}
/** Present a distinct practical question and professional standard for each discipline. */
export default function ProgramPage({ params }: Props) {
  const program = programBySlug[params.slug],
    g = guides[params.slug];
  if (!program?.slug || !g?.role) notFound();
  const { slug, title } = program,
    Icon = icons[slug];
  const contact = "/contact?inquiry=training&program=" + slug;
  const inquiry = contact + "#start-conversation",
    visit = contact + "#appointments";
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ["Home", ""],
      ["Training", "/training"],
      [title, "/training/" + slug],
    ].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: base + path,
    })),
  };
  const section = "scroll-mt-24 border-b border-slate-200 py-12";
  const heading =
    "mb-5 mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl";
  const faqs = [
    ...g.faqs,
    [
      "Is this the complete curriculum?",
      "This is an overview. After enrolment and account activation, sign in to your student dashboard for the full curriculum and milestones. Your assignments, resources and project specifications become available as you progress.",
    ],
    [
      "How do I pay for training?",
      "Apply in person. After admission, agree on a payment plan and due dates with CRT. You can pay in full or in two or three instalments. Confirm the current intake and terms before paying.",
    ],
  ];
  return (
    <main id="main-content" className="bg-white pt-20 text-slate-900">
      <CourseSchema name={title} description={g.lead} path={"/training/"+slug} months={7}/>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c"),
        }}
      />
      <section className="bg-gradient-to-br from-slate-950 via-purple-950 to-purple-900 text-white">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-8 lg:px-8 lg:pb-20">
          <nav
            className="mb-10 flex flex-wrap gap-2 text-sm text-purple-200"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link> / <Link href="/training">Training</Link>{" "}
            / <span aria-current="page">{title}</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-widest text-purple-200">
                Professional diploma · 7 months · Ibadan
              </p>
              <h1 className="my-5 text-4xl font-semibold tracking-tight sm:text-5xl xl:text-6xl">
                {title}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-200">
                {g.lead}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#identity-title"
                  className="rounded-xl bg-white px-5 py-3 font-semibold text-purple-950"
                >
                  Explore the profession ↓
                </a>
                <a
                  className="font-semibold underline underline-offset-4"
                  href="#programme-details"
                >
                  Tuition & payment options
                </a>
              </div>
            </div>
            <div className="rounded-3xl border border-white/20 bg-white/10 p-7">
              <div className="flex items-center gap-3 text-sm font-semibold text-purple-200">
                <Icon size={26} aria-hidden />A decision on the job
              </div>
              <h2 className="mb-3 mt-6 text-2xl font-semibold">{g.question}</h2>
              <p className="leading-7 text-purple-100">{g.judgement}</p>
              <WorkExample slug={slug} />
            </div>
          </div>
        </div>
      </section>
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14 lg:px-8 lg:py-16">
        <div className="min-w-0 leading-7 text-slate-700 max-lg:order-2">
          <section className="border-b border-slate-200 pb-12">
            <p className={label}>Understanding the profession</p>
            <h2 className={heading + " scroll-mt-28"} id="identity-title">
              {g.role}
            </h2>
            <p className="text-lg leading-8">{g.work}</p>
            <dl className="mt-7 grid gap-5">
              {[
                ["Value to a business", g.value],
                ["Professional practice", g.practice],
                ["Who you work with", g.team],
                ["What competence looks like", g.review],
              ].map(([term, detail]) => (
                <div
                  key={term}
                  className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-5"
                >
                  <dt className="font-semibold text-slate-950">{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section id="audience" className={section}>
            <p className={label}>Who this pathway is for</p>
            <h2 id="audience-title" className={heading}>
              Is this a good fit for you?
            </h2>
            <p>{g.fit}</p>
            <p className="mt-3">
              Plan for weekday classes in Ibadan, regular practice on your
              laptop and time to revise your work after feedback.
            </p>
            <Link className={link + " mt-5"} href="/training/pathfinder">
              <Compass size={20} aria-hidden />
              Unsure? Get guidance with CRT PathFinder →
            </Link>
          </section>
          <section id="progression" className={section}>
            <p className={label}>Professional progression</p>
            <h2 id="progression-title" className={heading}>
              Where this path can lead
            </h2>
            <p>
              CRT recommends building these capabilities as your
              responsibilities grow. Senior roles require judgement developed
              through experience.
            </p>
            <ol className="my-6 grid gap-3">
              {g.stages.map((s, i) => (
                <li className="flex items-center gap-4" key={s}>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-900">
                    0{i + 1}
                  </span>
                  <span className="font-medium text-slate-950">{s}</span>
                </li>
              ))}
            </ol>
            <h3
              id="coverage"
              className="scroll-mt-24 font-semibold text-slate-950"
            >
              What CRT covers in {title}
            </h3>
            <p className="mt-1">{g.focus}</p>
            <h3 id="growth-title" className="mt-5 font-semibold text-slate-950">
              Future growth
            </h3>
            <p>{program.growth}</p>
          </section>
          <section id="capabilities" className={section}>
            <p className={label}>Capabilities developed</p>
            <h2 id="capabilities-title" className={heading}>
              What you’ll learn to do
            </h2>
            <ul className="grid gap-4">
              {[
                ...g.skills,
                "Explain decisions to a client, document your work and respond to feedback from a team.",
              ].map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <Check
                    className="mt-1 shrink-0 text-purple-700"
                    size={19}
                    aria-hidden
                  />
                  {s}
                </li>
              ))}
            </ul>
            <h3 className="mb-3 mt-7 font-semibold text-slate-950">
              Tools and methods
            </h3>
            <ul className="flex flex-wrap gap-2">
              {g.tools.map((t) => (
                <li
                  className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium"
                  key={t}
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl bg-purple-50 p-6">
              <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-purple-950">
                <Lightbulb size={21} aria-hidden />
                Your complete learning roadmap
              </h3>
              <p>
                This page summarises the programme. After enrolment and account
                activation, your private student dashboard gives you the
                detailed curriculum, technical and professional milestones,
                completion requirements and instructor feedback. CRT releases
                assignments, project specifications and learning resources as
                you progress.
              </p>
            </div>
          </section>
          <section className={section}>
            <p className={label}>Training and assessment</p>
            <h2 className={heading} id="perspective-title">
              How you develop and demonstrate your skills
            </h2>
            <p>
              CRT assesses you through assignments and practical projects. There
              are no written exams.
            </p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                [
                  "Practise",
                  "Work through a problem with an instructor, then try a variation yourself.",
                ],
                [
                  "Review and improve",
                  "Explain your decisions, receive feedback and correct your work.",
                ],
                [
                  "Demonstrate",
                  "Present your capstone, show the result and explain how you verified it.",
                ],
              ].map(([h, d]) => (
                <li key={h} className="border-l-2 border-purple-300 pl-4">
                  <h3 className="font-semibold text-slate-950">{h}</h3>
                  <p className="mt-2 text-sm leading-6">{d}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className={section}>
            <p className={label}>Programme outcomes</p>
            <h2 className={heading} id="project-title">
              What you can take away
            </h2>
            <h3 className="font-semibold text-slate-950">Portfolio evidence</h3>
            <p>{g.evidence}</p>
            <PracticeExample slug={slug} />
            <h3 className="mt-6 font-semibold text-slate-950">
              Examples of work you could produce
            </h3>
            <ul className="my-3 list-disc space-y-1 pl-5 marker:text-purple-700">
              {g.projects.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="text-sm">
              These examples illustrate possible work. Your instructor will
              provide your assigned projects through your dashboard.
            </p>
            <h3 className="mt-6 font-semibold text-slate-950">
              Certification and graduation
            </h3>
            <p>
              To earn your CRT {title} certificate, complete the required
              assignments and projects and demonstrate the programme
              capabilities to your instructors.
            </p>
            {slug === "software-development" && (
              <p className="mt-3">
                You can also earn component certificates in{" "}
                {papers.slice(0, -1).join(", ")} and {papers[4]} by
                demonstrating the relevant capabilities.
              </p>
            )}
            <Link className={link + " mt-4"} href="/verify">
              Verify a CRT certificate →
            </Link>
          </section>
          <section className="py-12">
            <p className={label}>Programme FAQs</p>
            <h2 id="faq-title" className={heading}>
              Questions about {title}
            </h2>
            {faqs.map(([q, a]) => (
              <details className="group border-b border-slate-200" key={q}>
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-semibold text-slate-950">
                  {q}
                  <ChevronDown
                    size={19}
                    className="shrink-0 group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="pb-5">{a}</p>
              </details>
            ))}
          </section>
        </div>
        <Tuition slug={slug} visit={visit} inquiry={inquiry} />
      </div>
      <section id="admissions" className="scroll-mt-24 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-200">
            Admissions &amp; enrolment
          </p>
          <h2 className="mt-4 text-3xl font-semibold" id="cta-title">
            Start your {title} application in Ibadan
          </h2>
          <ol className="my-8 grid gap-6 sm:grid-cols-3">
            {[
              ["Visit CRT", "Discuss your goals and apply in person."],
              [
                "Make payment",
                "Once admitted, pay in full or make your agreed first instalment.",
              ],
              [
                "Activate your account",
                "Keep your code safe after payment. Admissions will guide you while online activation is paused.",
              ],
            ].map(([h, d], i) => (
              <li key={h}>
                <h3 className="font-semibold">
                  <span className="mr-2 text-purple-200">0{i + 1}</span>
                  {h}
                </h3>
                <p className="mt-2 text-slate-200">{d}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-center gap-6">
            <Link href={visit} className={primary}>
              Book an Office Visit →
            </Link>
            <Link
              className="font-semibold underline underline-offset-4"
              href={inquiry}
            >
              Ask About This Programme
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
