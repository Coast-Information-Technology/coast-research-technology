export const services = [
  {
    "slug": "website-development",
    "title": "Website Development",
    "short": "Help people find your business and get in touch.",
    "description": "We build websites that explain what you do, show your work and give visitors a clear way to enquire, book or request a quote.",
    "question": "Do you already have a domain, brand identity or website?",
    "projects": [
      "hysync-global",
      "sparkling-wave",
      "conceptual-integrated-consulting",
      "noornest-cleaning"
    ]
  },
  {
    "slug": "web-application-development",
    "title": "Web Application Development",
    "short": "Give customers a place to book, pay and manage services.",
    "description": "We build browser-based applications where customers can complete tasks and your team can manage the work behind each request.",
    "question": "Who will use the application and what should they be able to do?",
    "projects": [
      "techedu-solution",
      "asancha",
      "sharpcredit",
      "crt-web-application"
    ]
  },
  {
    "slug": "mobile-app-development",
    "title": "Mobile App Development",
    "short": "Reach customers and field teams on Android and iOS.",
    "description": "We design mobile applications around how people use their phones, including tasks that depend on the camera, notifications or an unreliable connection.",
    "question": "Which devices should the app support and where will people use it?",
    "projects": []
  },
  {
    "slug": "business-systems",
    "title": "Internal Business Applications",
    "short": "Run daily operations and reporting in one place.",
    "description": "We build custom applications that help organisations manage daily operations, coordinate employees, track activities, organise information, generate reports and analyse data to make more informed decisions, all from one central system.",
    "question": "Which departments and activities should the system support?",
    "projects": [
      "sharpcredit",
      "techedu-solution",
      "crt-web-application"
    ]
  },
  {
    "slug": "enterprise-software-development",
    "title": "Enterprise Software Development",
    "short": "Connect departments, branches and business partners.",
    "description": "We design connected software for organisations that need teams across locations to work from consistent records while retaining control over access and approvals.",
    "question": "How many branches, teams and existing systems need to work together?",
    "projects": [
      "coastlink24",
      "crt-web-application"
    ]
  },
  {
    "slug": "api-development-integration",
    "title": "API Development & Integration",
    "short": "Connect payments, data and external services.",
    "description": "We build the connections that let applications exchange information, from payment confirmations and identity checks to USSD requests and customer notifications.",
    "question": "Which systems or providers need to exchange information?",
    "projects": [
      "techedu-solution",
      "sharpcredit",
      "coastlink24"
    ]
  },
  {
    "slug": "business-automation",
    "title": "Business Process Automation",
    "short": "Automate repeatable work and flag exceptions.",
    "description": "We turn routine tasks such as approvals, collections, reconciliation and reporting into repeatable workflows with clear points for human review.",
    "question": "Which tasks do staff repeat and when should someone intervene?",
    "projects": [
      "sharpcredit",
      "techedu-solution"
    ]
  },
  {
    "slug": "ai-solutions",
    "title": "AI-Powered Solutions",
    "short": "Match opportunities, interpret information and draft content.",
    "description": "We build AI features into software people already use. We define the information the AI can use, how results are checked and when a person should make the final decision.",
    "question": "What information should the AI use and who should review its output?",
    "projects": [
      "asancha",
      "techedu-solution"
    ]
  },
  {
    "slug": "software-maintenance",
    "title": "Software Maintenance & Technical Support",
    "short": "Keep existing systems working as needs change.",
    "description": "We support live applications, investigate incidents, maintain integrations and improve features as your business and service providers change.",
    "question": "What is running today and what problems are you experiencing?",
    "projects": [
      "sharpcredit"
    ]
  }
];
export type Service = typeof services[number];
export const serviceFor=(slug?:string)=>services.find(s=>s.slug===slug);
export const servicePath=(slug:string)=>"/systems-engineering/"+slug;
export const projectEnquiry="/contact?inquiry=engineering#start-conversation";
export function discuss(service:string,project?:string){
  const params=new URLSearchParams({inquiry:"engineering",service});
  if(project)params.set("project",project);
  return "/contact?"+params.toString()+"#start-conversation";
}
export const projectServices=(slug:string)=>services.filter(s=>s.projects.includes(slug));
const primary:Record<string,string>={asancha:"ai-solutions","techedu-solution":"web-application-development",sharpcredit:"business-automation",coastlink24:"enterprise-software-development","crt-web-application":"business-systems"};
export const projectService=(slug:string)=>primary[slug]||projectServices(slug)[0]?.slug;
