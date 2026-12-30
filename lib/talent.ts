// lib/talent.ts
// Published portfolio details shared by the directory, profiles and homepage.
export type Person = {
  id:string; name:string; field:string; role:string;
  skills:string; project:string; problem:string; work:string; modes:string[];
  status:string; specialisations?:string[]; skillGroups?:Record<string,string[]>;
  photo?:string; projectUrl?:string; githubUrl?:string;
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
    project:"PadeeSpace",
    problem:"Students needed a place to find academic support, connect with peers and learn together.",
    work:"I started the branding work for PadeeSpace and established its visual direction. As part of the frontend team, I also helped plan, design and develop the platform.",
    projectUrl:"https://padeespace.com/",
    githubUrl:"https://github.com/ibrahimAlamin347"
  }
];
export const findPerson = (id?:string) => people.find(person=>person.id===id);
