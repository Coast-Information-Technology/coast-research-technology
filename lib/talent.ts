// lib/talent.ts
// Published portfolio details shared by the directory, profiles and homepage.
export type Person = {
  id:string; name:string; field:string; role:string;
  skills:string; project:string; problem:string; work:string; modes:string[];
  status:string; specialisations?:string[]; skillGroups?:Record<string,string[]>;
  projectSlug:string; testing?:string; skillsTitle?:string; photo?:string; projectUrl?:string; githubUrl?:string; portfolioUrl?:string; caseStudy?:string; location?:string; experience?:string; education?:string; engagements?:string;
};

export const people:Person[] = [
  {
    id:"ibrahim-al-amin-akanji",
    name:"Ibrahim Al-amin Akanji",
    photo:"/team/ibrahim-al-amin-akanji.webp",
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
    id:"martins-olumide-adeyeni",
    name:"Martins Olumide Adeyeni",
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
      "Next.js"
    ],
    "Backend and data": [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB"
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
}
];
export const findPerson = (id?:string) => people.find(person=>person.id===id);
