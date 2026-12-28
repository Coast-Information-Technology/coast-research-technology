import { Action } from "@/components/home/HomeUI";

export const metadata = { title: "CRT Talent | Sample student projects", robots: { index: false } };

const samples = [["analytics","Tomi A.","Data analytics","Stock planner","Excel · SQL · Power BI","A shop kept running out of popular items.","I joined sales and stock records, flagged products at risk and checked the dashboard against a manual count.","Open to internships"],
  ["web","Amina B.","Frontend development","Course finder","React · TypeScript · CSS","Students struggled to compare class schedules on phones.","I built filters for courses and time slots and tested the results on narrow screens and with a keyboard.","Open to junior roles"],
  ["backend","Chidi O.","Backend development","Clinic bookings","Node.js · PostgreSQL","Two patients could reserve the same time slot.","I built a booking service and tested simultaneous requests to confirm that only one reservation succeeded.","Open to project work"],
  ["mobile","Bola K.","Mobile development","Field notes","Flutter · SQLite","Field teams lost notes when their connection dropped.","I saved notes on the device and tested synchronisation after switching off airplane mode.","Open to internships"],
  ["security","Zainab S.","Cybersecurity","Access review","Linux · Audit logs","A training office needed to review access to shared files.","I mapped permissions by role in a practice environment and verified that only authorised accounts could open restricted folders.","Open to junior roles"],
  ["database","Ife E.","Database administration","Library recovery","PostgreSQL · SQL","A school library needed a reliable way to recover borrowing records.","I created a backup schedule, restored a test database and compared the recovered loans with the originals.","Open to project work"],
  ["ai","Musa D.","Data science and AI","Enquiry sorter","Python · pandas · scikit-learn","An admissions team spent time sorting routine questions.","I trained a model on fictional messages, checked its mistakes and sent uncertain cases for manual review.","Open to internships"],
  ["fullstack","Ada N.","Software development","Repair tracker","Next.js · SQL","Customers had to call a workshop for progress updates.","I built a job tracker and tested that each customer could see only their own repairs.","Open to junior roles"]];

export default function TalentPage() {
  return (
    <main id="main-content" className="bg-slate-50 pb-16 pt-20 text-slate-950">
      <div className="mx-auto max-w-6xl px-6">
        <div className="py-12">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-700">CRT Talent · Student guide</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Show what you built.</h1>
          <p className="my-5 max-w-2xl text-lg leading-8 text-slate-700">These eight fictional examples show how to describe your own contribution. They are not candidates for hire. CRT reviews real submissions and asks for permission before publishing.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a className="rounded-lg bg-purple-800 px-5 py-3 font-semibold text-white" href="/CRT-Talent-Profile.txt" download>Download template and examples ↓</a>
            <Action secondary href="/contact?inquiry=talent#start-conversation">Request talent</Action>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {samples.map(([id,name,role,title,skills,problem,work,status]) => (
            <article id={id} key={id} className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-purple-700">Fictional example · {role}</p>
              <h2 className="mt-3 text-2xl font-semibold">{name} · {title}</h2>
              <p className="mt-2 text-sm text-purple-800">{skills}</p>
              <p className="mt-5 leading-7">{problem}</p>
              <p className="mt-2 leading-7 text-slate-700">{work}</p>
              <p className="mt-5 border-t pt-4 text-sm">Sample availability · {status}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
