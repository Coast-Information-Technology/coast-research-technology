export const services = [
  {
    "slug": "website-development",
    "title": "Website Development",
    "short": "We build websites where visitors can explore your services, see examples of your work and request a quote.",
    "description": "We design and build websites that introduce your business, show your work and answer customers’ questions. We plan the layout and navigation so visitors can find a service and request a quote on any device.",
    "question": "Do you already have a domain, brand identity or website?",
    "projects": [
      "hysync-global",
      "sparkling-wave",
      "conceptual-integrated-consulting",
      "noornest-cleaning",
      "coast-infrastructure-systems"
    ]
  },
  {
    "slug": "web-application-development",
    "title": "Web Application Development",
    "short": "Customers can sign in through a browser to book appointments, make payments and track their requests.",
    "description": "We include UI/UX design in web application development. We plan and test the steps customers take to book or pay, and build dashboards where staff can manage each request.",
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
    "short": "We build Android and iOS apps that let customers place orders or field teams record visits and upload photos on the go.",
    "description": "We design and build Android and iOS apps. Our UI/UX work starts with tasks people perform on the move, such as photographing a delivery, capturing a signature and sending an update when the connection returns.",
    "question": "Which devices should the app support and where will people use it?",
    "projects": []
  },
  {
    "slug": "ussd-application-development",
    "title": "USSD Application Development",
    "short": "Customers dial a short code and follow simple menus to check balances, request services or track applications without mobile data.",
    "description": "We build phone menus that customers can use on basic phones and smartphones without an internet connection. We connect each menu to your business system so people can check a balance, submit a request or follow up on an application.",
    "question": "What should customers be able to do when they dial your code, and do you already have a USSD provider?",
    "projects": [
      "sharpcredit"
    ]
  },
  {
    "slug": "business-systems",
    "title": "Internal Business Applications",
    "short": "Give staff one place to assign tasks, track stock and prepare reports without piecing together separate spreadsheets.",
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
    "short": "Connect branches and departments so teams can share records, follow approval rules and compare performance across locations.",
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
    "short": "We connect your software to payment, messaging and other services so your records update without staff retyping information.",
    "description": "We build connections that let applications exchange information. For example, when a payment provider confirms a transaction, your system can mark the invoice as paid and send a receipt.",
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
    "short": "Let your software match payments to invoices, send reminders and flag discrepancies for a team member to review.",
    "description": "We map routine work and agree on rules for each step. Software can then match payments to invoices, send overdue reminders and route disputed transactions to someone who can resolve them.",
    "question": "Which tasks do staff repeat and when should someone intervene?",
    "projects": [
      "sharpcredit",
      "techedu-solution"
    ]
  },
  {
    "slug": "ai-solutions",
    "title": "AI-Powered Solutions",
    "short": "We build AI tools that match people with relevant opportunities, summarise documents and draft content for human review.",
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
    "short": "We investigate faults, repair broken connections and update live software as your business and its service providers change.",
    "description": "We support software that is already in use. We investigate errors, adapt connections when providers change their services and test fixes before release. We also plan improvements around the problems users report.",
    "question": "What is running today and what problems are you experiencing?",
    "projects": [
      "sharpcredit"
    ]
  },
  {
    "slug": "database-design",
    "title": "Database Design",
    "short": "We organise customer, order and payment records so teams can find information quickly and produce consistent reports.",
    "description": "We plan how your records fit together, which details must be unique and who can change them. We design the database around the searches and reports your team relies on every day.",
    "question": "What records do you keep and what questions should your reports answer?",
    "projects": []
  },
  {
    "slug": "cloud-infrastructure-deployment",
    "title": "Cloud Infrastructure & Deployment",
    "short": "We set up cloud hosting, launch your application and put monitoring and backups in place to help you recover from disruptions.",
    "description": "We prepare the servers, network and access controls your application needs. We set up a repeatable way to release updates, monitor the live service and restore a working version if a release fails.",
    "question": "What are you launching or moving, and where does it run today?",
    "projects": []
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
