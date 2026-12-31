import ProjectMedia from "@/components/projects/ProjectMedia";
import {shareImage} from "@/lib/share-image";
import WorkExample from "@/components/WorkExample";
import { decisions } from "@/lib/service-decisions";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { EngineeringCTA, ServiceIcon } from "@/components/EngineeringUI";
import { services, serviceFor, servicePath, discuss } from "@/lib/engineering";
import { guides } from "@/lib/engineering-content";
import { getServicePrices } from "@/lib/service-pricing";
import { projects } from "@/lib/projects-data";

type Props = { params: { slug: string } };
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export function generateMetadata({ params }: Props) {
  if (params.slug === "ui-ux-design")
    permanentRedirect("/systems-engineering#services");
  const s = serviceFor(params.slug);
  if (!s) notFound();
  const title = s.title + " in Nigeria and the United Kingdom | CRT";
  const url = servicePath(s.slug);
  const description =
    s.short +
    " Explore how CRT works, what affects pricing and how to discuss your project.";
  const socialCard = ["ai-solutions", "api-development-integration", "business-automation", "business-systems", "cloud-infrastructure-deployment", "database-design", "enterprise-software-development", "mobile-app-development", "software-maintenance", "ussd-application-development", "web-application-development", "website-development"].includes(s.slug) ? "service-" + s.slug : "engineering";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { images: [shareImage(`/media/social/${socialCard}.png`)],  title, description, url, type: "website" },
  };
}
export default async function ServicePage({ params }: Props) {
  if (params.slug === "ui-ux-design")
    permanentRedirect("/systems-engineering#services");
  const s = serviceFor(params.slug);
  if (!s) notFound();
  const guide = guides[s.slug],
    price = (await getServicePrices())[s.slug],
    href = discuss(s.slug);
  const [decision, cost, check] = decisions[s.slug];
  const related = serviceFor(guide.related);
  const featured:Record<string,string>={"website-development":"coast-infrastructure-systems","web-application-development":"techedu-solution","business-automation":"sharpcredit","ai-solutions":"asancha","enterprise-software-development":"coastlink24"};
  const examples = projects.filter((p) => s.projects.includes(p.slug)).sort((a,b)=>Number(b.slug===featured[s.slug])-Number(a.slug===featured[s.slug]));
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    url: "https://coastresearchtechnology.com" + servicePath(s.slug),
    provider: {
      "@type": "Organization",
      name: "Coast Research Technology",
      url: "https://coastresearchtechnology.com",
    },
  };
  return (
    <main id="main-content" className="bg-white pt-20 text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-9 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap gap-2 text-sm text-purple-200"
          >
            <Link href="/">Home</Link> /{" "}
            <Link href="/systems-engineering">Engineering</Link> /{" "}
            <span aria-current="page">{s.title}</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                {s.title}
              </h1>
              <p className="my-7 max-w-2xl text-lg leading-8 text-slate-200">
                {s.description}
              </p>
              <EngineeringCTA href={href} />
              <WorkExample slug={s.slug} />
            </div>
            <aside className="rounded-2xl bg-purple-100 p-7 text-purple-950">
              <ServiceIcon slug={s.slug} />
              <h2 className="mt-6 text-sm font-bold uppercase tracking-widest">
                Project guide
              </h2>
              <p className="mb-3 mt-2 text-2xl font-bold">
                {price
                  ? "From ₦" + price.toLocaleString("en-US")
                  : "Priced after assessment"}
              </p>
              <p className="leading-6">
                We confirm the scope, delivery schedule and any ongoing costs
                before quoting.
              </p>
              <p className="mt-5 border-t border-purple-300 pt-5 font-semibold">
                {s.question}
              </p>
            </aside>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-purple-800">
          Example workflow
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          {guide.heading}
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          {guide.scenario}
        </p>
        <ol className="my-9 grid gap-5 md:grid-cols-3">
          {guide.steps.map((line, i) => {
            const [title, body] = line.split("|");
            return (
              <li key={title} className="rounded-2xl bg-slate-50 p-6">
                <span className="text-sm font-bold text-purple-700">
                  0{i + 1}
                </span>
                <h3 className="my-3 text-xl font-semibold">{title}</h3>
                <p className="leading-7 text-slate-700">{body}</p>
              </li>
            );
          })}
        </ol>
        <section className="mb-12 rounded-3xl bg-slate-950 p-7 text-white md:p-10">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-200">
            A decision to make together
          </p>
          <h2 className="mt-4 max-w-3xl text-2xl font-semibold">{decision}</h2>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-semibold text-purple-200">
                What affects the quote
              </h3>
              <p className="mt-2 leading-7 text-slate-200">{cost}</p>
            </div>
            <div>
              <h3 className="font-semibold text-purple-200">
                Example acceptance check
              </h3>
              <p className="mt-2 leading-7 text-slate-200">{check}</p>
            </div>
          </div>
          <Link
            className="mt-7 inline-block font-semibold underline underline-offset-4"
            href="/systems-engineering#approach"
          >
            How CRT plans, tests and hands over a system →
          </Link>
        </section>
        <div className="grid gap-8 border-t pt-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">{guide.faq}</h2>
            <p className="my-4 leading-7 text-slate-700">{guide.answer}</p>
            {related && (
              <Link
                className="font-semibold text-purple-800"
                href={servicePath(related.slug)}
              >
                Explore {related.title} →
              </Link>
            )}
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-semibold">
              {examples.length
                ? "Related work"
                : "What to bring to our first conversation"}
            </h2>
            {examples.length ? (
              examples.map((p,index) => (
                <Link
                  key={p.slug}
                  href={"/projects/" + p.slug}
                  className="block border-b py-3 font-semibold text-purple-800"
                >
                  {index===0&&<ProjectMedia slug={p.slug} title={p.name}/>}
                  <span className="flex justify-between gap-3">{p.name} <span aria-hidden="true">→</span></span>
                  {index===0&&<span className="mt-2 block text-sm font-normal leading-6 text-slate-700">{p.summary}</span>}
                </Link>
              ))
            ) : (
              <p className="leading-7">
                {s.question} A brief outline is enough. Please leave out
                passwords, customer records and confidential documents.
              </p>
            )}
          </div>
        </div>
        <div className="mt-12 rounded-2xl bg-purple-50 p-8">
          <h2 className="mb-5 text-2xl font-semibold">
            Tell us about your project
          </h2>
          <p className="mb-6 max-w-2xl leading-7">
            {s.question} Share a brief example without confidential records or
            passwords. Your enquiry will include this service.
          </p>
          <EngineeringCTA href={href} />
        </div>
      </section>
    </main>
  );
}
