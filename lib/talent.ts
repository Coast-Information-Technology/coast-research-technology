// lib/talent.ts
// Published portfolio details shared by the directory, profiles and homepage.
export type Person = {
  id:string; name:string; field:string; role:string; portrait:number | null;
  skills:string; project:string; problem:string; work:string; modes:string[];
  status:string; specialisations?:string[]; skillGroups?:Record<string,string[]>;
  projectUrl?:string; githubUrl?:string;
};

export const people:Person[] = [
  {
    id:"ibrahim-al-amin-akanji",
    name:"Ibrahim Al-amin Akanji",
    role:"Brand Strategist | UI/UX Designer | Creative Technologist",
    field:"Brand strategy and product design",
    portrait:null, status:"", modes:[],
    specialisations:["Brand Strategy","Product Design","Visual Identity","Digital Product Development"],
    skills:"Brand strategy · UI/UX design · React · Next.js",
    skillGroups:{
      "Brand strategy":["Brand Research","Competitor Analysis","Brand Positioning","Brand Identity Development","Creative Direction"],
      "Product and visual design":["UI/UX Design","Product Planning","Visual Storytelling","Graphic Design"],
      "Design tools":["Figma","Canva","CorelDRAW","Adobe Creative Tools"],
      "Software development":["JavaScript","TypeScript","React","Next.js","React Native","PHP","Backend Development"],
      "Cloud computing":["Cloud Computing","Microsoft Azure"]
    },
    project:"PadeeSpace",
    problem:"Students needed a place to find academic support, connect with peers and learn together.",
    work:"I started the branding work for PadeeSpace and established its visual direction. As part of the frontend team, I also helped plan, design and develop the platform.",
    projectUrl:"https://padeespace.com/",
    githubUrl:"https://github.com/ibrahimAlamin347"
  },
  {
    "id": "analytics",
    "name": "Tomi A.",
    "field": "Data analytics",
    "project": "Stock planner",
    "skills": "Excel · SQL · Power BI",
    "problem": "A shop kept running out of popular items.",
    "work": "I joined sales and stock records, flagged products at risk and checked the dashboard against a manual count.",
    "portrait": 0,
    "status": "Available",
    "role": "Data analyst",
    "modes": [
      "Remote",
      "Hybrid"
    ]
  },
  {
    "id": "web",
    "name": "Amina B.",
    "field": "Frontend development",
    "project": "Course finder",
    "skills": "React · TypeScript · CSS",
    "problem": "Students struggled to compare class schedules on phones.",
    "work": "I built filters for courses and time slots and tested the results on narrow screens and with a keyboard.",
    "portrait": 1,
    "status": "Open to employment",
    "role": "Frontend developer",
    "modes": [
      "On-site",
      "Hybrid"
    ]
  },
  {
    "id": "backend",
    "name": "Chidi O.",
    "field": "Backend development",
    "project": "Clinic bookings",
    "skills": "Node.js · PostgreSQL",
    "problem": "Two patients could reserve the same time slot.",
    "work": "I built a booking service and tested simultaneous requests to confirm that only one reservation succeeded.",
    "portrait": 2,
    "status": "Unavailable",
    "role": "Backend developer",
    "modes": [
      "Remote"
    ]
  },
  {
    "id": "mobile",
    "name": "Bola K.",
    "field": "Mobile development",
    "project": "Field notes",
    "skills": "Flutter · SQLite",
    "problem": "Field teams lost notes when their connection dropped.",
    "work": "I saved notes on the device and tested synchronisation after switching off airplane mode.",
    "portrait": 3,
    "status": "Available",
    "role": "Mobile developer",
    "modes": [
      "On-site"
    ]
  },
  {
    "id": "security",
    "name": "Zainab S.",
    "field": "Cybersecurity",
    "project": "Access review",
    "skills": "Linux · Audit logs",
    "problem": "A training office needed to review access to shared files.",
    "work": "I mapped permissions by role in a practice environment and verified that only authorised accounts could open restricted folders.",
    "portrait": 4,
    "status": "Open to projects",
    "role": "Security analyst",
    "modes": [
      "Hybrid"
    ]
  },
  {
    "id": "database",
    "name": "Ife E.",
    "field": "Database administration",
    "project": "Library recovery",
    "skills": "PostgreSQL · SQL",
    "problem": "A school library needed a reliable way to recover borrowing records.",
    "work": "I created a backup schedule, restored a test database and compared the recovered loans with the originals.",
    "portrait": 5,
    "status": "Open to employment",
    "role": "Database administrator",
    "modes": [
      "Remote",
      "On-site"
    ]
  },
  {
    "id": "ai",
    "name": "Musa D.",
    "field": "Data science and AI",
    "project": "Enquiry sorter",
    "skills": "Python · pandas · scikit-learn",
    "problem": "An admissions team spent time sorting routine questions.",
    "work": "I trained a model on fictional messages, checked its mistakes and sent uncertain cases for manual review.",
    "portrait": 6,
    "status": "Unavailable",
    "role": "Machine learning engineer",
    "modes": [
      "Hybrid"
    ]
  },
  {
    "id": "fullstack",
    "name": "Ada N.",
    "field": "Software development",
    "project": "Repair tracker",
    "skills": "Next.js · SQL",
    "problem": "Customers had to call a workshop for progress updates.",
    "work": "I built a job tracker and tested that each customer could see only their own repairs.",
    "portrait": 7,
    "status": "Open to projects",
    "role": "Full-stack developer",
    "modes": [
      "Remote"
    ]
  }
];

export const findPerson = (id?:string) => people.find(person=>person.id===id);
