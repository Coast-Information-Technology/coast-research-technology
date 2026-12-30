// lib/talent.ts
// Published portfolio details shared by the directory, profiles and homepage.
export type Person = {
  id:string; name:string; field:string; role:string;
  skills:string; project:string; problem:string; work:string; modes:string[];
  status:string; specialisations?:string[]; skillGroups?:Record<string,string[]>;
  projectSlug:string; testing?:string; skillsTitle?:string; photo?:string; projectUrl?:string; githubUrl?:string;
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
  }
];
export const findPerson = (id?:string) => people.find(person=>person.id===id);
