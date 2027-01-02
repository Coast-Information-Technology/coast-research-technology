// lib/talent.ts
// Published portfolio details shared by the directory, profiles and homepage.
export type Person = {
  homepage?: {project:string; work:string};
  firstName:string; intro:string; bio:string; featured?:string;
  id:string; name:string; field:string; role:string;
  skills:string; project:string; problem:string; work:string; modes:string[];
  membership?: string;
  linkedInUrl?: string;
  indexable?: boolean;
  crtStatus?: "In training" | "Programme completed" | "Graduated";
  status:string; specialisations?:string[]; skillGroups?:Record<string,string[]>;
  projectSlug:string; testing?:string; skillsTitle?:string; photo?:string; projectUrl?:string; githubUrl?:string; portfolioUrl?:string; caseStudy?:string; location?:string; experience?:string; education?:string; engagements?:string;
};

export const people:Person[] = [
  {
    crtStatus:"Graduated", firstName:"Al-amin", intro:"Brand identity and interface design for digital products.",
    bio:"Al-amin works across brand research, visual identity and interface design. On PadeeSpace, he helped shape the product from its first brand decisions through to the frontend.",
    id:"ibrahim-al-amin-akanji",
    education:"B.Sc., University of Ibadan",
    name:"Ibrahim Al-amin Akanji",
    photo:"/team/al-amin-akanji-ibrahim.webp",
    role:"Brand Strategist | UI/UX Designer | Creative Technologist",
    field:"Brand strategy and product design",
    status:"Unavailable", modes:["Hybrid"],
    specialisations:["Brand Strategy","Product Design","Visual Identity","Digital Product Development"],
    skills:"Brand strategy · UI/UX design · React · Next.js",
    skillGroups:{
      "Brand strategy":["Brand Research","Competitor Analysis","Brand Positioning","Brand Identity Development","Creative Direction"],
      "Product and visual design":["UI/UX Design","Product Planning","Visual Storytelling","Graphic Design"],
      "Design tools":["Figma","Canva","CorelDRAW","Adobe Creative Tools"],
      "Software development":["JavaScript","TypeScript","React","Next.js","React Native","PHP","Backend Development"],
      "Cloud computing":["Cloud Computing","Microsoft Azure"]
    },
    project:"PadeeSpace", projectSlug:"padeespace",
    problem:"Students needed a place to find academic support, connect with peers and learn together.",
    work:"I started the branding work for PadeeSpace and established its visual direction. As part of the frontend team, I also helped plan, design and develop the platform.",
    projectUrl:"https://padeespace.com/",
    githubUrl:"https://github.com/ibrahimAlamin347"
  },
  {
    crtStatus:"Graduated", firstName:"Martins", intro:"Business software for checking daily sales and tracing missing collections.",
    bio:"Martins builds web applications for everyday business tasks. In DailyClose, he brought sales records, collection checks and follow-up work into one place and tested the results on desktop and mobile.",
    id:"martins-olumide-adeyeni",
    name:"Martins Olumide Adeyeni",
    education:"B.Sc., Miva Open University",
    photo:"/talent-photos/martins-olumide-adeyeni.webp",
    role:"Software Developer",
    field:"Software Development",
    status:"Unavailable", modes:["Hybrid"],
    specialisations:["Software Development"],
    skills:"React · Next.js · TypeScript · JavaScript · PostgreSQL · Git",
    skillsTitle:"Technical skills",
    skillGroups:{
      "Frontend":["React","Next.js"],
      "Languages":["TypeScript","JavaScript"],
      "Database":["PostgreSQL"],
      "Version control":["Git"]
    },
    project:"DailyClose", projectSlug:"dailyclose",
    projectUrl:"https://dailyclose-ng.netlify.app/",
    problem:"Small businesses need to compare daily sales with the money collected, spot discrepancies and track each one until it is resolved.",
    work:"I built DailyClose to help small businesses reconcile daily sales and investigate differences in collections. I added guest access, secure account sign-in and cloud storage for reports.",
    testing:"I tested report calculations, checked that saved data persisted and tested access on desktop and mobile devices."
  },
  {
  crtStatus:"Graduated", firstName:"Afeez", featured:"esport-engine", intro:"Web applications that connect customers, service providers and payments.",
  bio:"Afeez works on both sides of a web application, from the screens people use to the APIs that handle bookings, messages and orders. His projects span local services, online retail, sports and market data.",
  "id": "agboola-afeez",
  "name": "Agboola Afeez",
  "role": "Full-Stack Web Developer",
  "field": "Marketplace and e-commerce applications",
  "photo": "/team/agboola-afeez.webp",
  "status": "Open to selected opportunities",
  "modes": [
    "Remote",
    "Hybrid",
    "On-site"
  ],
  "specialisations": [
    "Service marketplaces",
    "E-commerce",
    "Real-time messaging",
    "Payment integration"
  ],
  "skills": "React · Next.js · Node.js · MongoDB",
  "skillsTitle": "Technical skills",
  "skillGroups": {
    "Frontend": [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js", "Tailwind CSS"
    ],
    "Backend and data": [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB", "PostgreSQL", "Prisma"
    ],
    "Real-time features": [
      "WebSockets",
      "Socket.IO",
      "Email notifications"
    ],
    "Integrations": [
      "Paystack",
      "Map APIs"
    ]
  },
  "project": "ServiceXpress",
  "projectSlug": "servicexpress",
  "problem": "Customers often find a provider in one place, agree on the work in another and pay separately. ServiceXpress brings those steps into one marketplace.",
  "work": "I built features for both customers and service providers. Customers can find nearby providers and discuss a job in real time. I connected the booking process to payment handling, wallet balances and email updates.",
  "githubUrl": "https://github.com/Drealtimmex",
  "portfolioUrl": "https://my-portfolio-afeez.vercel.app/",
  "projectUrl": "https://servicexpressng.com/",
  "caseStudy": "https://my-portfolio-afeez.vercel.app/projects/servicexpress",
  "location": "Oyo State, Nigeria",
  "experience": "Project and internship experience since 2022",
  "education": "B.Sc. Mechanical Engineering, University of Ilorin, 2023",
  "engagements": "Full-time, part-time, contract, freelance or internship"
},
{
  "id": "adeleke-segun-michael",
  "name": "Adeleke Segun Michael",
  "firstName": "Michael",
  "photo": "/team/segun-michael-adeleke.jpeg",
  "crtStatus": "Graduated",
  "indexable": true,
  "role": "Software Engineer | Frontend Engineer | Product Builder",
  "location": "Ibadan, Oyo State, Nigeria",
  "field": "Software engineering and frontend application development",
  "intro": "I build web applications that help people coordinate work and keep track of responsibilities.",
  "bio": "Michael works across product planning, interface design, backend engineering and testing. He leads development of CircleUp and built a testing lab where developers can see how their interfaces behave when a request fails or a connection drops.",
  "status": "Unavailable",
  "modes": [
    "Hybrid"
  ],
  "specialisations": [
    "Frontend Engineering",
    "Full-Stack Development",
    "Software Architecture",
    "Digital Product Development"
  ],
  "project": "CircleUp",
  "projectSlug": "circleup",
  "projectUrl": "https://circleup-user-frontend.vercel.app/",
  "skills": "React · Next.js · TypeScript · NestJS · PostgreSQL",
  "problem": "Plans and decisions get scattered across conversations, making it hard to see who is responsible for each task.",
  "work": "I lead development of CircleUp, from product planning and system architecture to frontend and backend engineering. I design how people share plans, assign responsibilities and control access across personal, group and business workspaces.",
  "education": "Computer Science, Miva Open University",
  "githubUrl": "https://github.com/generalsmart01",
  "skillGroups": {
    "Frontend engineering": [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Vite",
      "Framer Motion",
      "Responsive Web Development"
    ],
    "Frontend architecture and resilience": [
      "Component Architecture",
      "Reusable UI Components",
      "State Management",
      "Error Handling",
      "Network State Simulation",
      "Responsive Interface Design"
    ],
    "Backend development": [
      "Node.js",
      "NestJS",
      "RESTful APIs",
      "Prisma ORM",
      "Mongoose",
      "API Integration",
      "Authentication and Authorisation"
    ],
    "Database management": [
      "PostgreSQL",
      "MongoDB",
      "SQL",
      "Database Design",
      "Data Modelling"
    ],
    "Software engineering": [
      "System Architecture",
      "Product Planning",
      "Software Testing",
      "Application Security",
      "Technical Documentation"
    ],
    "Software testing and quality assurance": [
      "Unit Testing",
      "Integration Testing",
      "End-to-End Testing",
      "Vitest",
      "Playwright",
      "ESLint"
    ],
    "Financial technology": [
      "Payment Systems",
      "Transaction Reconciliation",
      "Transaction Monitoring",
      "SQL-based Data Analysis"
    ],
    "Development and deployment tools": [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "pgAdmin",
      "Vercel",
      "CI/CD"
    ]
  }
},
{
  "id": "bashorun-bimbola-rasheed",
  "name": "Bashorun Bimbola Rasheed",
  "firstName": "Bimbola",
  "photo": "/team/bashorun-bimbola-rasheed.webp",
  "role": "Software Developer | Web Application Developer | Researcher",
  "field": "Software and Web Application Development",
  "intro": "I build web applications for businesses and research teams, from the interface people use to the database behind it.",
  "bio": "Bimbola brings more than nine years of practical experience to web development and research support. He plans how people will navigate a service, builds the frontend and backend, and checks that the application works across devices after deployment. His research work includes data analysis and visualisation.",
  "location": "Ilorin, Nigeria",
  "experience": "9+ years",
  "education": "B.Sc. Geography and Environmental Management, University of Ilorin\nM.Sc. Geography and Environmental Management, University of Ilorin",
  "membership": "Nigerian Red Cross Society",
  "crtStatus": "Graduated",
  "indexable": true,
  "status": "Open to selected opportunities",
  "modes": [
    "Remote",
    "Hybrid",
    "On-site"
  ],
  "engagements": "Part-time, contract or freelance",
  "specialisations": [
    "Full-Stack Development",
    "Database Design & API Integration",
    "Responsive Web Design",
    "Research & Data Analysis"
  ],
  "skills": "React · Next.js · Node.js · PHP · Laravel · Python · SQL · JavaScript",
  "skillGroups": {
    "Frontend development": [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Bootstrap",
      "Tailwind CSS",
      "Responsive layouts",
      "UI implementation"
    ],
    "Backend and architecture": [
      "Node.js",
      "Express.js",
      "PHP",
      "Laravel",
      "MERN stack",
      "Application architecture",
      "API integration"
    ],
    "Database design": [
      "SQL",
      "PostgreSQL",
      "MySQL",
      "MongoDB"
    ],
    "Research and analysis": [
      "Python",
      "SPSS",
      "Google Colab",
      "Data analysis",
      "Data visualisation",
      "Research support"
    ],
    "Development and deployment": [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Postman",
      "WordPress",
      "Vercel",
      "Cloud deployment",
      "Debugging",
      "Maintenance"
    ],
    "Project delivery": [
      "Technical documentation",
      "Project coordination",
      "Client communication"
    ]
  },
  "githubUrl": "https://github.com/BimbolaCodes",
  "linkedInUrl": "https://www.linkedin.com/in/bashorun-bimbola-msc-382468168",
  "project": "Responsive Web Application Development",
  "projectSlug": "responsive-web-application-development",
  "problem": "An organisation needed a web interface that made information and services easy to reach on both phones and desktop computers.",
  "work": "I planned and built the application, connected reusable interface components to the backend and database, and checked navigation and layouts across screen sizes. I also supported deployment and troubleshooting."
},
{
  id:"omojuwa-emmanuel-oluwagbenga", name:"Omojuwa Emmanuel Oluwagbenga", firstName:"Gbenga",
  photo:"/team/omojuwa-emmanuel-oluwagbenga.webp", indexable:true,
  role:"Data Analyst | Data Architecture | Relational Data Modelling",
  intro:"I use data to help teams trace a payment or find the cause of a stock shortage.",
  bio:"Gbenga combines a background in economics with experience managing a building materials store. He collaborated on the database redesign for SharpCredit’s banking API upgrade. His StockTrace case study examines when to transfer stock between branches. In BoardFlow, he explores how an advertising team can compare billboard bookings and track unpaid invoices.",
  field:"Data analysis and relational data modelling", location:"Ibadan, Oyo State, Nigeria",
  experience:"3 years (2024–2026)", education:"B.Sc. Economics, Olabisi Onabanjo University, 2022 · CRT Data Analytics, 2025",
  crtStatus:"Graduated", status:"Open to selected opportunities", modes:["Hybrid"], engagements:"Full-time",
  specialisations:["Database design","Financial transaction modelling","Data validation","Inventory analysis"],
  skills:"SQL · Excel · PostgreSQL · SQLite · MySQL · Python",
  skillGroups:{
    "Data architecture":["Relational data modelling","Entity relationship diagrams","Database design"],
    "Data analysis":["SQL","Excel","Data cleaning","Data validation","Excel dashboards","Python fundamentals"],
    "Databases and tools":["PostgreSQL","MySQL","SQLite","pgAdmin","SQL Server Management Studio"],
    "Business operations":["Inventory analysis","Budgeting","Supplier coordination"]
  },
  homepage:{
    project:"StockTrace",
    work:"I drew on my experience managing a building materials store for StockTrace. The dashboard helps managers trace a shortage and see whether another branch can supply the stock before they place an order."
  },
  project:"SharpCredit", projectSlug:"sharpcredit", featured:"stocktrace",
  problem:"How can a team trace a payment when a bank confirms its outcome later?",
  work:"I contributed to the database redesign for a banking API upgrade, helping the team link payment records with verification, status checks and later responses.",
  githubUrl:"https://github.com/emmanculate", linkedInUrl:"https://www.linkedin.com/in/omojuwa-emmanuel-a82a591b5"
}
];
export const findPerson = (id?:string) => people.find(person=>person.id===id);

export const profilesPerPage = 3;
export function directoryLink(page:number) {
  return (page>1 ? "/talent?page="+page : "/talent")+"#profiles";
}
export function directoryFor(id:string) {
  return directoryLink(Math.floor(people.findIndex(person=>person.id===id)/profilesPerPage)+1);
}
