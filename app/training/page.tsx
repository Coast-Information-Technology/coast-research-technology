import {socialPreview} from "@/lib/share-image";
import WorkExample from "@/components/WorkExample";
import ProjectMedia from "@/components/projects/ProjectMedia";
import ProgrammeTabs from "./ProgrammeTabs";
import TrainingFilm from "./TrainingFilm";
import {Lightbulb,Wrench,Repeat,ClipboardCheck,Pencil,Rocket,Check} from "lucide-react";
import { acceleratorList } from "@/lib/training-links";
import Link from "next/link";
import type { Metadata } from "next";
import { programs, trainingPolicy } from "@/lib/training-programs";

export const metadata: Metadata = {
  title: "Software Engineering & Tech Training in Ibadan | CRT",
  description: "Develop practical systems capability at Coast Research Technology, Ibadan. Explore software development, cybersecurity, data analytics, AI, database and mobile training.",
  alternates: { canonical: "https://coastresearchtechnology.com/training" },
  twitter: {card:"summary_large_image" as const,images:[socialPreview("/training")]},
    openGraph: { images: [socialPreview("/training")], 
    title: "Technology Training in Ibadan | Coast Research Technology",
    description: "Learn to work in tech—or build your own systems. Practice-led training, projects and technical reviews at CRT in Ibadan.",
    url: "https://coastresearchtechnology.com/training",
    type: "website"
  },
  robots: { index: true, follow: true }
};

const differentiators = [
  { title:"Systems Thinking", desc:"Understand how users, workflows, data, interfaces, services, infrastructure, security, and outcomes connect." },
  { title:"Implementation-Driven Learning", desc:"Build, test, debug and improve practical solutions rather than relying on passive instruction." },
  { title:"Review and Correction", desc:"Use assignments, repetition, feedback and technical review to improve how solutions are built." },
  { title:"Professional and Independent Capability", desc:"Develop transferable ability for professional work, independent delivery, entrepreneurship and original products." },
];
const pathways = [
  { name:"Professional Programmes", desc:"Start with the foundations of your chosen field and work towards a project you can demonstrate and explain.", note:"7 months", href:"#programmes", link:"Compare professional programmes" },
  { name:"Accelerator Programmes", desc:"Build on skills you can already use independently. Before admission, you must demonstrate the foundation required for your chosen track in a practical assessment.", note:"3 months · Prior skills required", href:"#accelerators", link:"Explore the three accelerators" },
  { name:"Industrial Training (IT/SIWES)", desc:"Complete your industrial attachment through practical training, supervised assignments and project work. Check the requirements against your school’s placement dates.", note:"Confirm your placement period with admissions", href:"#it-siwes", link:"Check IT/SIWES requirements" },
];
const lifecycle = [
  ["Understand","Learn the principles behind what you are doing, why they matter and how different parts of a technology system work together.",Lightbulb],
  ["Implement","Apply what you have learnt by building functional solutions under the guidance of experienced instructors.",Wrench],
  ["Practise","Strengthen your skills through exercises, assignments and increasingly challenging tasks that require independent thinking.",Repeat],
  ["Review","Present your work, explain your decisions and receive feedback on your approach, accuracy and quality of execution.",ClipboardCheck],
  ["Correct","Identify mistakes, understand their causes and improve your work using the feedback you receive.",Pencil],
  ["Deliver","Complete practical projects, demonstrate how they work and explain the thinking behind your solution.",Rocket],
] as const;
const learning = [
  ["Instructor-Led Physical Classes","Learn directly from instructors who design, develop and maintain technology solutions. Ask questions, follow practical demonstrations and receive guidance as you work."],
  ["Hands-On Learning","Work on your personal laptop during training sessions. Apply concepts as you learn them and develop confidence through consistent practical experience."],
  ["Individual Assignments","Complete tasks independently to strengthen your understanding, identify areas that need improvement and develop your ability to solve problems without constant supervision."],
  ["Collaborative Projects","Work with other students, share responsibilities, communicate ideas and understand how different technical roles contribute to the delivery of a complete solution."],
  ["Technical Reviews and Feedback","Present your work, explain your decisions and receive feedback that helps you improve the quality, structure and reliability of what you produce."],
  ["Professional Working Practices","Develop habits that are essential in a professional environment, including documentation, communication, time management, accountability and attention to detail."]
];
const expectations=[
  "Attend classes consistently and punctually.",
  "Come prepared with your personal laptop.",
  "Complete assignments and practical exercises.",
  "Practise beyond classroom sessions.",
  "Be willing to receive feedback and correct mistakes.",
  "Take responsibility for your learning and progress."
];
const summaries:Record<string,string>={
  "software-development":"Learn how to design, build, test and deploy web applications. Understand how user interfaces, databases, application logic and external services work together to create complete software systems.",
  "cyber-security":"Learn how to identify security risks and protect applications, networks, infrastructure and organisational information. Develop the skills to manage access and prevent unauthorised users from accessing protected systems and data.",
  "data-analytics":"Learn how to collect, organise, clean and analyse data generated by different technology systems. Build reports and interactive dashboards that help businesses understand performance, identify trends and make informed decisions.",
  "data-science-ai":"Learn how to use programming, statistics and machine learning to discover patterns in data, make predictions and develop intelligent solutions that address practical problems across different industries.",
  "database-administration":"Learn how to design, manage, secure and optimise databases. Understand how organisations store information, maintain data integrity, control access, reduce the risk of system failures and recover data when unexpected disruptions occur.",
  "mobile-development":"Learn how to design, build, test and deploy mobile applications. Understand how mobile interfaces, application logic, databases and connected services work together to deliver functional and reliable mobile experiences."
};
const admissions = [
  ["Visit CRT","Discuss your goals and apply at our Ibadan office."],
  ["Make payment","Once admitted, pay the agreed amount."],
  ["Activate your account","Keep your code safe. Admissions will guide you while online activation is paused."]
] as const;
const faqs = [
  ["Can I complete my IT or SIWES placement at CRT?", <>Yes. University and polytechnic students can complete their placement through supervised, in-person training in Ibadan. You’ll work on assignments and a practical project. The three-month programme costs ₦200,000. <Link className="font-semibold text-purple-800 underline underline-offset-4" href="/training/it-siwes">See IT/SIWES requirements and how to apply</Link>.</>],
  ["Is training online or physical?", "CRT's established format is physical, instructor-led and hands-on training in Ibadan."],
  ["Do I need a laptop?", "Yes. A personal laptop is required for the practical programmes."],
  ["Do I need previous experience?", "Beginners can start with a Professional Programme. For a three-month accelerator, you must first complete a practical task independently and explain your approach. If you need more time on the foundations, we’ll recommend a longer programme."],
  ["How long do programmes last?", "Professional programmes run for seven months. Accelerator programmes run for three months."],
  ["Can I pay in instalments?", "Yes. For seven-month professional programmes you can pay in full or in two or three instalments. Agree on dates with admissions before paying. Ask separately about accelerators and IT/SIWES."],
  ["Will I build projects?", "Yes. Practical exercises, supervised implementation and project work are central to CRT's learning approach."],
  ["Will I receive a certificate?", "A certificate of completion is issued subject to meeting the programme's completion and institutional requirements."],
  ["Does CRT guarantee employment?", "No. CRT develops demonstrable skills for professional work and independence; employment and specific earnings are not guaranteed."],
  ["How do I apply?", "Choose a programme and send a training inquiry. CRT will provide the current application and intake instructions."]
] as const;
const disciplineLinks = [
  ["Software Development","/training/software-development"],
  ["Cyber Security","/training/cyber-security"],
  ["Data Science & AI","/training/data-science-ai"],
  ["Data Analytics","/training/data-analytics"],
  ["Database Administration","/training/database-administration"],
  ["Mobile Application Development","/training/mobile-development"]
] as const;
function Heading({id,label,title,description}:{id:string;label:string;title:string;description?:string}) {
  return <header className="mb-9 max-w-4xl"><p className="text-sm font-bold uppercase tracking-[.2em] text-purple-800">{label}</p><h2 id={id} className="scroll-mt-32 mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">{title}</h2>{description && <p className="mt-5 text-lg leading-relaxed text-slate-700">{description}</p>}</header>;
}
function CTA({href,children}:{href:string;children:React.ReactNode}){
  return <Link href={href} className="inline-flex min-h-12 items-center rounded-md bg-purple-800 px-6 py-3 font-semibold text-white transition-colors hover:bg-purple-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700">{children} <span aria-hidden="true" className="ml-2">→</span></Link>;
}

export default function TrainingPage() {
  const items = disciplineLinks.map(([name,href],i)=>({
    "@type":"ListItem",position:i+1,name,url:"https://coastresearchtechnology.com"+href
  }));
  const jsonLd = { "@context":"https://schema.org", "@type":"ItemList", name:"CRT technology training programmes", itemListElement:items };
  return <main id="main-content" className="bg-white text-slate-900">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,"\\u003c")}}/>
    <section className="bg-slate-950 px-6 pb-24 pt-36 text-white lg:px-8" aria-labelledby="training-title">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr_1fr]"><div>
        <p className="text-sm font-bold uppercase tracking-[.25em] text-purple-200">Coast Research Technology Training</p>
        <h1 id="training-title" className="mt-6 max-w-5xl text-4xl font-semibold tracking-tight md:text-6xl">Learn to Work in Tech.<br/><span className="text-purple-300">Or Learn to Build Your Own.</span></h1>
        <p className="mt-7 max-w-3xl text-xl leading-relaxed text-slate-200">Learn in small, weekday classes in Ibadan. Practise on your laptop, get feedback from working engineers and build projects you can explain.</p>

        <div className="mt-9 flex flex-wrap gap-4"><Link href="#programmes" className="rounded-md bg-white px-6 py-3 font-semibold text-purple-950 hover:bg-purple-100">Explore Training Programmes →</Link><Link href="#learning-model" className="rounded-md border border-white/50 px-6 py-3 font-semibold text-white hover:bg-white/10">How We Train →</Link></div>
        </div><TrainingFilm scene="hero"/>
      </div>
    </section>

    <nav className="mx-auto flex max-w-7xl flex-wrap gap-x-5 gap-y-2 border-b border-slate-200 px-6 py-5 text-sm font-semibold text-purple-800" aria-label="On this training page">
      {[["programmes","Programmes"],["requirements","Requirements"],["fees","Fees and instalments"],["it-siwes","IT / SIWES"],["faqs","FAQs"],["admissions-heading","Admissions"]].map(([id,label])=><a className="inline-flex min-h-11 items-center underline underline-offset-4" href={"#"+id} key={id}>{label}</a>)}
    </nav>
    <section className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20 lg:px-8" id="why-crt" aria-labelledby="difference-title">
      <Heading id="difference-title" label="Why Train With CRT?" title="Learn from the team that builds real systems." description="At Coast Research Technology, we design, build and maintain applications for clients in Nigeria and the United Kingdom. From our base in Ibadan, we work with organisations anywhere in the world. Our instructors bring that experience into the classroom." />
      <p className="mb-6 max-w-3xl leading-7 text-slate-700">Imagine building a booking system. What happens if two people choose the same slot? Can a customer change their own booking without seeing anyone else’s details? You test both situations and explain how your design keeps the service easy to use and protects each customer.</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{differentiators.map(item=><article key={item.title} className="rounded-lg border border-slate-200 bg-slate-50 p-6"><h3 className="text-xl font-semibold">{item.title}</h3><p className="mt-4 leading-relaxed text-slate-700">{item.desc}</p></article>)}</div>
      <Link href="/projects" className="mt-8 inline-block font-semibold text-purple-800 hover:underline">Explore our engineering projects →</Link>
    </section>

    <section className="bg-purple-50 px-6 py-20 lg:px-8" aria-labelledby="pathways-heading"><div className="mx-auto max-w-7xl">
      <Heading id="pathways-heading" label="Training Pathways" title="Which training path fits your goals?" description="Start with the foundations, build on skills you already have or complete your industrial training with us."/>
      <div className="grid gap-5 lg:grid-cols-3">{pathways.map(path=>(
        <article key={path.name} className="flex flex-col rounded-xl border border-purple-100 bg-white p-6">
          <h3 className="text-xl font-semibold">{path.name}</h3>
          <p className="mt-2 text-sm font-medium text-purple-900">{path.note}</p>
          <p className="mb-5 mt-3 leading-7 text-slate-700">{path.desc}</p>
          <Link className="mt-auto font-semibold text-purple-800 hover:underline" href={path.href}>{path.link} →</Link>
        </article>
      ))}</div>
    </div></section>

    <section id="learning-model" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 lg:px-8" aria-labelledby="learning-heading">
      <Heading id="learning-heading" label="How We Develop Capability" title="From Understanding to Independent Delivery" description="Learning a technology is one thing. Knowing when, why and how to apply it to solve a problem is what makes that knowledge valuable."/>
      <p className="mb-8 max-w-3xl text-lg leading-8 text-slate-700">At CRT, our training follows a structured process that develops understanding, strengthens practical ability and prepares students to work independently.</p>
      <ol className="grid gap-x-7 gap-y-8 md:grid-cols-2 lg:grid-cols-3">{lifecycle.map(([name,description,Icon],i)=>
        <li key={name} className="relative border-t border-purple-200 pt-5">
          <div className="flex items-center gap-3 text-purple-800"><span className="rounded-xl bg-purple-50 p-3"><Icon aria-hidden="true" size={22}/></span><span className="text-sm font-semibold">Step {i+1}</span></div>
          <h3 className="mt-4 text-xl font-semibold">{name}</h3>
          <p className="mt-2 leading-7 text-slate-700">{description}</p>
        </li>)}</ol>
      <p className="mt-10 max-w-4xl border-l-4 border-purple-700 pl-5 text-lg font-medium leading-8">Our goal is for you to reach a point where you can understand a problem, decide how to approach it, develop a solution and take responsibility for the outcome.</p>
    </section>

    <section className="border-t border-slate-200 px-6 py-20 lg:px-8" aria-labelledby="learning-experience"><div className="mx-auto max-w-7xl">
      <Heading id="learning-experience" label="Learning at CRT" title="What Does Learning at CRT Look Like?" description="Every stage of our training methodology comes to life in the classroom. From your first practical exercise to your final project, you will work directly with instructors, apply what you learn and gradually take greater responsibility for your work."/>
      <TrainingFilm scene="lesson"/>
      <div className="grid gap-x-12 gap-y-7 md:grid-cols-2">{learning.map(([name,description])=>
        <article key={name}><h3 className="text-xl font-semibold">{name}</h3><p className="mt-2 leading-7 text-slate-700">{description}</p></article>)}</div>
      <aside id="requirements" className="mt-12 scroll-mt-28 rounded-2xl border border-purple-100 bg-purple-50 p-6 md:p-9">
        <h3 className="text-2xl font-semibold">Requirements and expectations</h3>
        <p className="my-4 leading-7">Bring your own laptop and attend weekday classes in Ibadan. Beginners can join professional programmes. Accelerators require prior skills and an entry assessment.</p>
        <ul className="my-6 grid gap-4 md:grid-cols-2">{expectations.map(item=><li key={item} className="flex gap-3"><Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-purple-800"/>{item}</li>)}</ul>
        <p className="max-w-4xl border-t border-purple-200 pt-5 leading-7 text-slate-700">Your instructors will guide you, challenge you and support your development. Your commitment to learning and consistent practice will play an important role in your progress.</p>
      </aside>
    </div></section>

    <section id="programmes" className="relative scroll-mt-20 bg-slate-50 px-6 py-16 lg:px-8" aria-labelledby="programmes-heading">
      <span id="accelerators" className="absolute top-0 scroll-mt-20" aria-hidden="true"/>
      <span id="it-siwes" className="absolute top-0 scroll-mt-20" aria-hidden="true"/>
      <div className="mx-auto max-w-7xl">
      <Heading id="programmes-heading" label="Explore Our Programmes" title="What Would You Like to Specialise In?" description="The same practical approach to learning runs through every programme at CRT. What changes is the kind of problems you learn to solve, the technologies you work with and the solutions you develop."/>
      <p className="mb-6 text-slate-700">Explore our programmes and discover where your interests and ambitions can take you.</p>
      <ProgrammeTabs>
        <div>
          <p className="font-semibold text-purple-800">{trainingPolicy.professionalDuration} · Physical classes · Practical projects · Personal laptop required</p>
          <p className="mb-7 mt-3 max-w-3xl leading-7 text-slate-700">Build a strong foundation in your chosen field and progressively develop the knowledge, practical skills and professional discipline required to work on real technology systems.</p>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{programs.map(program=><article key={program.slug} className="flex flex-col rounded-xl border border-slate-200 bg-white p-7"><WorkExample slug={program.slug}/><p className="text-xs font-bold uppercase tracking-[.16em] text-purple-800">Professional Programme</p><h3 className="mt-3 text-2xl font-semibold">{program.title === "Cyber Security" ? "Cybersecurity" : program.title}</h3><p className="mt-3 flex-1 leading-relaxed text-slate-700">{summaries[program.slug] || program.intro}</p><Link href={`/training/${program.slug}`} className="mt-6 font-semibold text-purple-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700">Explore {program.title === "Cyber Security" ? "Cybersecurity" : program.title} →</Link></article>)}</div>

        </div>
      <div className="rounded-2xl border border-purple-200 bg-white p-6 sm:p-8">
        <p className="text-sm font-semibold text-purple-800">Accelerator Programmes · 3 months</p>

        <p className="mt-3 font-medium">Prior experience and a practical entry assessment are required for all three tracks.</p>
        <div className="my-6 grid gap-4 lg:grid-cols-3">
          {acceleratorList.map(track=><Link key={track.slug} href={"/training/accelerators/"+track.slug} className="flex flex-col rounded-xl border border-purple-200 bg-purple-50 p-5 hover:border-purple-500">
            <h4 className="text-xl font-semibold">{track.title}</h4><WorkExample slug={track.slug}/>
            <p className="my-3 leading-7 text-slate-700">{track.summary}</p>
            <span className="mt-auto font-semibold text-purple-800">See entry skills and project →</span>
          </Link>)}
        </div>
        <h4 className="text-xl font-semibold">Can you already work independently with the basics?</h4>
        <p className="mt-4 max-w-3xl leading-7 text-slate-700">Each accelerator builds on a specific set of skills. We use the full three months to teach and practise the specialisation. The course assumes you already know the foundations.</p>
        <h4 className="mt-5 font-semibold">How we check your readiness</h4>
        <p className="mt-2 max-w-3xl leading-7 text-slate-700">Before admission, you’ll complete a practical task without a step-by-step guide, explain your decisions and adapt your work when a requirement changes. You must demonstrate the skills your track requires, however you learnt them.</p>
        <p className="mt-3 max-w-3xl leading-7 text-slate-700">If you still need to build those skills, we’ll recommend a longer Professional Programme where you have time to learn and practise them properly.</p>
        <div className="mt-5 flex flex-wrap gap-5 font-semibold text-purple-800">
          <Link href="#programmes" className="hover:underline">Compare Professional Programmes →</Link>
          <Link href="/contact?inquiry=training#start-conversation" className="hover:underline">Ask about tracks and entry requirements →</Link>
        </div>
      </div>

        <article className="rounded-2xl border border-slate-200 bg-white p-7">
          <h3 className="text-2xl font-semibold">Industrial Training (IT/SIWES)</h3>
          <p className="my-5 max-w-3xl leading-7 text-slate-700">Complete your industrial attachment through structured technical training, supervised assignments and project work. Check your school’s placement dates and requirements with our admissions team before applying.</p>
          <CTA href="/training/it-siwes">Explore IT/SIWES requirements</CTA>
        </article>
      </ProgrammeTabs>
    </div></section>

    <section id="fees" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-14 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-widest text-purple-800">Seven-month professional programmes</p>
      <h2 className="mb-6 mt-3 text-3xl font-semibold">Tuition and instalments</h2>
      <dl className="grid gap-4 sm:grid-cols-3">
        {[["Full payment","₦500,000 once"],["Two instalments","₦250,000 each"],["Three instalments","₦200,000 first, then ₦150,000 twice"]].map(([label,value])=><div key={label} className="rounded-xl bg-purple-50 p-6"><dt>{label}</dt><dd className="mt-2 text-xl font-semibold text-purple-950">{value}</dd></div>)}
      </dl>
      <p className="my-5 leading-7">All three options total ₦500,000. Agree on payment dates with admissions. Accelerators and IT/SIWES have separate fees.</p>
      <div className="flex flex-wrap gap-5 font-semibold text-purple-800 underline"><Link href="/training/payments">Payments and refunds</Link><Link href="/training/terms">Training terms</Link></div>
    </section>
    <section id="opportunities" className="scroll-mt-24 bg-purple-50 px-6 py-20 lg:px-8" aria-labelledby="projects-heading"><div className="mx-auto max-w-7xl">
      <Heading id="projects-heading" label="Beyond the classroom" title="Turn Your Training Into Opportunities" description="Whether you want to work for a company, take on independent projects or build a business of your own, your work at CRT can help you show others what you can do."/>
      <div className="mb-8 grid gap-6 sm:grid-cols-2">
        {["DailyClose","PadeeSpace"].map(name=><Link key={name} href={"/projects/"+name.toLowerCase()} className="rounded-xl border border-purple-100 bg-white p-4 text-center font-semibold text-purple-900">
          <ProjectMedia slug={name.toLowerCase()} title={name}/>Explore {name} →
        </Link>)}
      </div>
      <div className="grid gap-5 lg:grid-cols-3">{[
        ["Showcase Your Work","Build a portfolio of your projects. With your permission, CRT can feature approved work and highlight your contribution to team projects.","Explore Student Projects","/projects?category=student"],
        ["Get Discovered Through CRT Talent","Choose which skills, projects and availability to share with employers and recruiters looking for people to hire or work with.","Explore CRT Talent","/talent"],
        ["Verify Your Achievements","Complete your programme requirements to earn a CRT certificate. Employers and institutions can use CRT verification to check eligible credentials.","Explore Credential Verification","/verify"]
      ].map(([title,body,label,href])=><article className="flex flex-col rounded-2xl border border-purple-100 bg-white p-6" key={title}>
        <h3 className="text-xl font-semibold">{title}</h3><p className="mb-6 mt-3 flex-1 leading-7 text-slate-700">{body}</p>
        <Link className="font-semibold text-purple-800 hover:underline" href={href}>{label} →</Link>
      </article>)}</div>
    </div></section>

    <section id="environment" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 lg:px-8" aria-labelledby="environment-heading">
      <Heading id="environment-heading" label="Our learning environment" title="A Comfortable Space to Learn, Practise and Grow" description="At our training centre in Ibadan, you work face-to-face with an instructor. When you get stuck, you can show them exactly where you need help."/>
      <a className="mb-6 inline-block font-semibold text-purple-800 underline underline-offset-4" href="#training-title">Watch the classroom tour ↑</a>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl bg-purple-950 p-8 text-white">
          <p className="text-6xl font-semibold text-purple-200">6</p><h3 className="mt-3 text-2xl font-semibold">Students maximum per class</h3>
          <p className="mt-5 leading-7">Small classes give you time to ask questions, practise alongside classmates and get individual feedback as your instructor follows your progress.</p>
        </div>
        <div className="grid gap-6 rounded-2xl border border-slate-200 p-7 lg:col-span-2">
          <div><h3 className="text-xl font-semibold">Physical, instructor-led training</h3><p className="mt-2 leading-7 text-slate-700">Watch a demonstration, try it on your own laptop and discuss your approach with the instructor during class.</p></div>
          <div><h3 className="text-xl font-semibold">Comfort and ambience</h3><p className="mt-2 leading-7 text-slate-700">We pay attention to lighting, seating, cleanliness and the way the classroom is arranged so you can see the teaching screen, work comfortably and concentrate.</p></div>
          <div><h3 className="text-xl font-semibold">A community of learners</h3><p className="mt-2 leading-7 text-slate-700">Compare approaches with classmates, collaborate on assignments and build professional relationships that can continue after training.</p></div>
        </div>
      </div>
      <dl className="my-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[["Location","Ibadan, Oyo State, Nigeria"],["Schedule",trainingPolicy.days],["Equipment",trainingPolicy.laptop],["Duration","7 months for professional programmes, 3 for accelerators"]].map(([key,value])=><div key={key}><dt className="font-semibold">{key}</dt><dd className="mt-1 text-slate-700">{value}</dd></div>)}</dl>
      <div className="flex flex-wrap items-center gap-5"><CTA href="/contact?inquiry=training#start-conversation">Ask a Training Question</CTA><a className="font-semibold text-purple-800 hover:underline" href="https://www.google.com/maps/dir/?api=1&destination=Coast+Research+Technology+Ibadan+Nigeria">Get Directions →</a></div>
    </section>

    <section id="faqs" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 lg:px-8" aria-labelledby="faqs-heading"><Heading id="faqs-heading" label="Frequently Asked Questions" title="Training Questions, Answered" />
      <div className="grid gap-3 md:grid-cols-2">{faqs.map(([question,answer])=><details key={question} className="group rounded-lg border border-slate-200 bg-white p-5"><summary className="cursor-pointer list-item rounded font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700">{question}</summary><p className="mt-4 leading-relaxed text-slate-700">{answer}</p></details>)}</div>
    </section>

    <section className="bg-slate-50 px-6 py-20 lg:px-8" aria-labelledby="admissions-heading"><div className="mx-auto max-w-7xl">
      <Heading id="admissions-heading" label="Admissions & Enrolment" title="Let’s Find the Right Starting Point for You" description="Choose a programme, ask for guidance or plan your office visit."/>
      <div className="grid gap-5 md:grid-cols-2">{[
        ["I Want to Explore the Programmes","Compare subjects, practical projects and skills across each field.","Explore Training Programmes","#programmes"],
        ["I Need Help Choosing a Programme","Explore your strengths and interests with PathFinder. For a personal recommendation, contact the training team while submissions are paused.","Explore CRT PathFinder","/training/pathfinder"],
        ["I Have Questions About Training","Send our admissions team a question about fees, entry requirements, class schedules or start dates. We’ll reply by email.","Ask a Training Question","/contact?inquiry=training#start-conversation"],
        ["I’m Ready to Begin","Check that you can attend weekday classes in Ibadan and bring a laptop. Applications are completed in person.","How to Apply","#how-to-apply"]
      ].map(([title,body,label,href],i)=><article className="flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-7" key={title}>
        <h3 className="text-xl font-semibold">{title}</h3><p className="mb-6 mt-3 flex-1 leading-7 text-slate-700">{body}</p>
        {i===3?<CTA href={href}>{label}</CTA>:<Link className="font-semibold text-purple-800 hover:underline" href={href}>{label} →</Link>}
      </article>)}</div>
      <h3 id="how-to-apply" className="mb-6 mt-12 scroll-mt-24 text-2xl font-semibold">How to apply</h3>
      <ol className="grid gap-4 md:grid-cols-3">{admissions.map(([name,value],i)=><li className="rounded-lg border border-slate-200 bg-white p-5" key={name}><span className="text-sm font-bold text-purple-800">{String(i+1).padStart(2,"0")}</span><h4 className="mt-3 font-semibold">{name}</h4><p className="mt-3 text-sm leading-relaxed text-slate-700">{value}</p></li>)}</ol>
      <div className="mt-8"><CTA href="/contact?visit=admissions#appointments">Book an Office Visit</CTA></div>
    </div></section>

  </main>;
}
