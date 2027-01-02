export type ProjectCategory = "client" | "coast" | "student";
export type Project = {
  slug: string;
  name: string;
  country?: "Nigeria" | "United Kingdom";
  credit?: string;
  portfolio?: Pick<Project,"headline"|"summary"|"features"|"solutionType"|"technologies"|"challenge"|"solution"|"evidence">;
  contributorId?: string;
  collaborators?: string[];
  technologies?: string[];
  repoUrl?: string;
  repoLabel?: string;
  caseStudy?: string;
  inProgress?: boolean;
  relationship: ProjectCategory;
  industry: string;
  solutionType: string;
  eyebrow: string;
  headline: string;
  summary: string;
  challenge: string;
  solution: string;
  features: { title: string; description: string }[];
  engineering: string;
  evidence: string;
  publicUrl?: string;
  disclosure?: string;
};

export const projects: Project[] = [
  {
    slug: "asancha", country: "United Kingdom", name: "Asancha", relationship: "client", industry: "Property technology", solutionType: "Intelligent platform",
    eyebrow: "AI-powered property sourcing and intelligence",
    headline: "AI-Powered Property Sourcing. Transparent, Intelligent Reviews.",
    summary: "An AI-powered property ecosystem connecting property owners, agents, sellers, investors and service providers. It combines on-market, off-market and below-market-value sourcing with intelligent matching, transparent property reviews, verification, investment intelligence and transaction coordination.",
    challenge: "Property opportunities involve owners, sellers, agents, sourcers, investors and service providers. Scattered information and opaque reviews can make it hard for these participants to assess opportunities, understand evidence and coordinate decisions.",
    solution: "CRT engineered a connected property technology ecosystem bringing stakeholders together through sourcing, transparent intelligent review, investment analysis, evidence-led verification, contextual communication and coordinated transactions.",
    features: [
      {title:"Intelligent property sourcing",description:"Discovery, personalized matching, on-market and off-market opportunities, and relevant investment criteria."},
      {title:"Property intelligence",description:"AI-assisted opportunity analysis and decision support, including below-market-value considerations where supported by available evidence."},
      {title:"Transparent intelligent review",description:"AI-assisted analysis with explainable considerations, structured property information and clear separation between recommendations and verified findings."},
      {title:"Verification and trust",description:"Governed documents, review decisions, correction processes, and traceable trust assessments."},
      {title:"Stakeholder collaboration",description:"Property owners, agents, sellers, investors and service providers coordinate relevant tasks, documents and communication."},
      {title:"Connected transactions",description:"Reservations, meetings, contextual messaging, payments, and transaction progress with clear responsibilities."},
      {title:"Partner integration",description:"Controlled APIs and partner access for approved property and intelligence workflows."}
    ],
    engineering:"A domain-oriented design separates property facts, published listings, verification, intelligence, messages, and transactions. This avoids treating AI suggestions as verified facts or allowing messages to change official decisions.",
    evidence:"A structured business architecture and implementation specifications define the connected platform and its governing workflows. Product screenshots, live-use claims, and outcome metrics will be included only when approved and verified.",
    publicUrl:"https://asancha.co.uk/"
  },
  {
    slug:"techedu-solution", country: "United Kingdom", name:"TechEdu Solution", relationship:"client", industry:"Education & careers", solutionType:"Integrated platform",
    eyebrow:"Education, career development and automation",
    headline:"Connecting Learning, Career Services, and Professional Development.",
    summary:"A connected education and career platform built by CRT with CareerConnect, an AI-powered CV Builder, automated bookings, classrooms, attendance, payments, subscriptions, and flexible payment plans.",
    challenge:"Students, professionals, and organizations need different education and career services, while administrators must coordinate bookings, classes, documents, payments, and ongoing support.",
    solution:"CRT built the user-facing and administrative platform modules that connect learning, career support, recruitment, booking, payment, and professional documentation into one service experience.",
    features:[
      {title:"AI-powered CV Builder",description:"Custom-developed professional CV creation, editing, templates, AI-assisted processing, previews and PDF exports."},
      {title:"CareerConnect",description:"Role-aware career and recruitment journeys, including professional profiles and job application workflows."},
      {title:"Booking and classrooms",description:"Automated service and session bookings, classroom management and attendance tracking."},
      {title:"Payments and flexible plans",description:"Stripe integration, checkout workflows, subscriptions, pricing structures, and installment options."},
      {title:"Administrative operations",description:"Role-based dashboards, service records, document handling, and operational management."}
    ],
    engineering:"CRT built the modules and connected their business workflows, not merely embedded a ready-made CV generator. Distinct user roles, controlled access, booking states, and payment models are part of the engineering design.",
    evidence:"The user-facing and administrative GitHub project structures document booking, classroom, attendance, payments, CareerConnect and CV Builder components. Client-approved screenshots and usage outcomes may be added.",
    publicUrl:"https://www.techedusolution.com/"
  },
  {
    contributorId:"omojuwa-emmanuel-oluwagbenga",
    credit:"Database architecture contributor",
    portfolio:{
      headline:"How do you trace a payment when the bank replies later?",
      solutionType:"Financial transaction data architecture",
      technologies:["PostgreSQL","Relational data modelling"],
      summary:"Gbenga worked with the team to redesign how SharpCredit links a payment to account checks, bank responses and follow-up enquiries during a banking API upgrade.",
      challenge:"A bank can acknowledge a request before confirming whether the money arrived. A single status cannot tell an investigator what happened between those two moments.",
      solution:"The team designed relationships that keep the original payment linked to later events and repeat attempts. Gbenga contributed to the data model so the team could accommodate changes in the bank’s response format while preserving earlier records.",
      features:[{title:"Modelling a payment over time",description:"Gbenga helped design how a payment relates to verification records, bank responses and subsequent status checks."}],
      evidence:"For example, a reviewer can distinguish an initial acknowledgement from a later confirmation and trace both back to the same payment. The illustration uses a simplified example. Source code and transaction records are private."
    },
    slug:"sharpcredit",country: "Nigeria", name:"SharpCredit",relationship:"client",industry:"Financial services",solutionType:"Automated lending & technical operations",
    eyebrow:"USSD lending, automation and continued technical supervision",
    headline:"Automated Lending. Reliable Operational Supervision.",
    summary:"A predominantly USSD-based automated lending platform covering customer journeys, loan disbursements, repayment collections, tracking, reconciliation, and advanced financial reporting, supported through CRT's continuing technical supervision.",
    challenge:"A lending platform must coordinate customer and loan records, accurate money movement, repayment collection, and the investigation of unusual or uncertain transaction outcomes.",
    solution:"The automated platform supports lending workflows and financial operations. CRT's continuing role is technical supervision, troubleshooting, integration upkeep, customer-support investigation, and improvements—not manual processing of every loan.",
    features:[
      {title:"USSD-based lending",description:"Loan-service access through supported mobile short-code journeys without requiring internet access."},
      {title:"Automated disbursement and collection",description:"Integrated loan disbursement workflows, repayment mandates and collection tracking."},
      {title:"Customer and loan tracking",description:"Customer records, loan status, repayment histories and account lifecycle information."},
      {title:"Reconciliation and reporting",description:"Automated operational reports and reconciliation workflows for investigating records and payment exceptions."},
      {title:"Ongoing technical supervision",description:"Monitoring, fault investigation, provider API updates, complaint resolution support and continuous technical improvement."}
    ],
    engineering:"The operating platform coordinates automated loan activities, while CRT oversees technical continuity, investigates failed or uncertain payment states, reconciles records, and updates integrations when requirements change. The web application exists; USSD remains the client's principal channel.",
    evidence:"The system supports automated reporting and reconciliation. Customer records and internal financial reports remain private.",
    disclosure:"Public-facing screenshots and quantitative disbursement claims are withheld pending the client's specific approval."
  },
  {
    slug:"sparkling-wave",country: "Nigeria", name:"Sparkling Wave",relationship:"client",industry:"Financial services",solutionType:"Corporate website & credit experience",
    eyebrow:"Financial services and credit journeys",
    headline:"Clearer Access to Financial Services.",
    summary:"Corporate and credit-focused web experiences supporting financial product discovery, customer information, and loan application journeys.",
    challenge:"Customers need to understand financial product offerings and find a clear route to relevant information and application experiences.",
    solution:"CRT developed corporate and credit-focused digital interfaces organized around the company's financial services.",
    features:[
      {title:"Service presentation",description:"Clear information about financial products and related services."},
      {title:"Credit experience",description:"Customer-facing pathways and interfaces for credit and loan information."},
      {title:"Responsive access",description:"Interfaces designed to work across supported screen sizes."}
    ],
    engineering:"Separate corporate and credit application repositories support focused customer journeys and financial-service presentation.",
    evidence:"The corporate website and credit application repositories provide evidence of the web experiences. No lending-volume or financial-performance outcomes are claimed.",
    publicUrl:"https://sparklingwavelimited.com.ng/"
  },
  {
    slug:"hysync-global",country: "Nigeria", name:"Hysync Global",relationship:"client",industry:"Logistics",solutionType:"Business website",
    eyebrow:"Logistics and customer inquiries",
    headline:"Making Logistics Services Easier to Discover.",
    summary:"A corporate logistics website presenting services, company information, and a quotation request experience.",
    challenge:"Customers looking for delivery and supply-chain services need accessible information and a straightforward way to request a quote.",
    solution:"CRT developed an organized website with logistics service content and customer inquiry pathways.",
    features:[
      {title:"Service discovery",description:"Structured logistics and supply-chain service information."},
      {title:"Quotation requests",description:"A focused route for customers to provide inquiry details."},
      {title:"Business presentation",description:"Consistent company and contact information across key pages."}
    ],
    engineering:"A focused web architecture makes navigation, content discovery, and quotation journeys straightforward.",
    evidence:"The live public site and its official-website repository provide reviewable website implementation evidence.",
    publicUrl:"https://hysyncs.com.ng/"
  },
  {
    slug:"conceptual-integrated-consulting",country: "Nigeria", name:"Conceptual Integrated Consulting (CICL)",relationship:"client",industry:"Consulting",solutionType:"Business website",
    eyebrow:"Consulting, training and appointment inquiries",
    headline:"Connecting Organizations With Consulting Expertise.",
    summary:"A professional-services website helping visitors explore consulting, HR and training services and request consultations.",
    challenge:"Organizations need to understand consulting services and identify appropriate opportunities to speak with a specialist.",
    solution:"CRT developed a structured digital presence connecting consulting service information with inquiry and booking pathways.",
    features:[
      {title:"Professional services",description:"Clear presentations of consulting, HR and organizational development offerings."},
      {title:"Consultation requests",description:"An accessible route for strategy-call and appointment inquiries."},
      {title:"Service navigation",description:"Organized content that helps visitors find relevant expertise."}
    ],
    engineering:"Content structure and inquiry journeys are matched to a professional consultancy's communication goals.",
    evidence:"The public website and connected CICL repository contain the service and booking interface implementation.",
    publicUrl:"https://ciconsult.com.ng/"
  },
  {
    slug:"noornest-cleaning",country: "United Kingdom", name:"Noornest Cleaning",relationship:"client",industry:"Business services",solutionType:"Business website",
    eyebrow:"UK cleaning services and customer enquiries",
    headline:"Helping Customers Find and Request Cleaning Services.",
    summary:"A UK-based cleaning services website with service information, quotation requests and customer contact pathways.",
    challenge:"Cleaning customers need to find suitable services, understand options and submit clear requests for quotes.",
    solution:"CRT developed a service-oriented website supporting discovery, inquiries and quote requests.",
    features:[
      {title:"Cleaning services",description:"Dedicated information for residential and commercial cleaning needs."},
      {title:"Customer quotation requests",description:"A structured journey for prospective customers to request pricing."},
      {title:"Contact and careers",description:"Practical customer communication and careers information."}
    ],
    engineering:"Service categories and quotation pathways are designed for clarity rather than unnecessary complexity.",
    evidence:"The live website and Noornest Cleaning source repository provide implementation evidence.",
    publicUrl:"https://www.noornestcleaning.co.uk/"
  },
  {
    slug:"coastlink24",country: "Nigeria", name:"CoastLink24",relationship:"coast",industry:"Financial services",solutionType:"Lender infrastructure",
    eyebrow:"Coast ecosystem · lending infrastructure",
    headline:"Connected Infrastructure for Lending Organizations.",
    summary:"A Coast ecosystem lending infrastructure platform designed around lender integrations, loan origination, payroll intelligence, disbursements, repayment mandates, reconciliation and reporting.",
    challenge:"Lending organizations need connected infrastructure for borrower eligibility, loan records, disbursement, repayment collection, and traceable operational exceptions.",
    solution:"CoastLink24 brings lender-facing processes into a connected infrastructure model rather than operating solely as a consumer loan marketplace.",
    features:[
      {title:"Origination and eligibility",description:"Lender operations, application workflows and payroll-related eligibility assessment."},
      {title:"Financial integrations",description:"Disbursement and collection integration support."},
      {title:"Mandates and reconciliation",description:"Repayment mandates, transaction matching, settlement and exception workflows."},
      {title:"Lender operations",description:"Operational tracking, controls and reporting for participating lenders."}
    ],
    engineering:"The approved business-rule architecture treats CoastLink24 as lender infrastructure with separate responsibilities for origination, financial operations and reporting.",
    evidence:"Project architecture and operational integration records inform this case study. Detailed feature availability and performance outcomes should be distinguished from the complete designed scope."
  },
  {
    slug:"coast-infrastructure-systems", country:"Nigeria", name:"Coast Infrastructure Systems Limited", relationship:"coast", industry:"Infrastructure", solutionType:"Corporate website",
    eyebrow:"Power, security and connectivity",
    headline:"Finding the right infrastructure service for a home or business",
    summary:"The Coast Infrastructure Systems Limited website helps visitors explore solar power, CCTV, networking and equipment procurement in Nigeria.",
    challenge:"Someone planning a new installation needs to know which services fit the site and how to request a quotation.",
    solution:"The website brings services, examples of previous work and quotation requests together so visitors can move from research to a specific enquiry.",
    features:[
      {title:"Service information",description:"Explore options for power, surveillance, connectivity and procurement."},
      {title:"Project examples",description:"Review the company’s work before getting in touch."},
      {title:"Request a quote",description:"Start an enquiry directly from the homepage."}
    ],
    engineering:"The homepage gives visitors two ways to start. They can explore the services first or go straight to a quote request.",
    evidence:"Visit the live website to review the service pages, projects and enquiry options.",
    publicUrl:"https://coastinfrastructure.netlify.app/"
  },
  {
    slug:"padeespace", technologies:["React","JavaScript","CSS"], name:"PadeeSpace", relationship:"student", industry:"Education & careers",
    solutionType:"Web application", contributorId:"ibrahim-al-amin-akanji",
    eyebrow:"Collaborative learning", headline:"A place for students to find support and learn together.",
    summary:"Ibrahim Al-amin Akanji shaped the PadeeSpace brand and contributed to product planning, design and frontend development as part of the team.",
    challenge:"Students need a way to find academic support and connect with peers who are working through similar problems.",
    solution:"PadeeSpace brings peer connections, academic support and collaborative learning together on one platform.",
    features:[
      {title:"Brand development",description:"Ibrahim initiated the branding process and established the platform’s visual direction."},
      {title:"Product planning and design",description:"He helped the team plan the product and design the student experience."},
      {title:"Frontend development",description:"He worked with the frontend team to implement the product interface."}
    ],
    engineering:"The project brought brand development, interface design and frontend implementation together.",
    evidence:"Explore the live site to see the visual identity and interface in use.",
    publicUrl:"https://padeespace.com/"
  },
  {
    slug:"dailyclose", technologies:["React","Next.js","TypeScript","JavaScript","PostgreSQL","Git"], name:"DailyClose", relationship:"student", industry:"Business services",
    solutionType:"Web application", contributorId:"martins-olumide-adeyeni",
    eyebrow:"Daily sales reconciliation", headline:"Did today’s collections match today’s sales?",
    summary:"Martins Olumide Adeyeni developed DailyClose to help small businesses reconcile sales, investigate collection discrepancies and track their resolution.",
    challenge:"At the end of the day, a business may find that the money collected differs from the sales recorded. The team needs to identify the difference and follow up until it is resolved.",
    solution:"DailyClose lets a business compare sales with collections, investigate discrepancies and save reports in the cloud for later review.",
    features:[
      {title:"Sales reconciliation",description:"Martins built the report calculations that help businesses compare recorded sales with collections."},
      {title:"Discrepancy investigation",description:"He developed a way to investigate differences and track progress towards resolution."},
      {title:"Access and report storage",description:"He added guest access, secure account sign-in and cloud storage for reports."}
    ],
    engineering:"The application supports guest access and signed-in accounts with cloud report storage.",
    evidence:"Martins tested the report calculations, checked that saved data persisted and tested access on desktop and mobile devices.",
    publicUrl:"https://dailyclose-ng.netlify.app/"
  },
  {
  "slug": "servicexpress", technologies:["Next.js","TypeScript","Node.js","MongoDB","Socket.IO","Paystack"], caseStudy:"https://my-portfolio-afeez.vercel.app/projects/servicexpress",
  "name": "ServiceXpress",
  "relationship": "student",
  "industry": "Local services",
  "solutionType": "Web application",
  "contributorId": "agboola-afeez",
  "eyebrow": "Service marketplace",
  "headline": "From finding a nearby provider to paying for the job",
  "summary": "Agboola Afeez helped customers find local providers, agree on a job and manage payments in one web application.",
  "challenge": "Customers often find a provider in one place, agree on the work in another and pay separately. ServiceXpress brings those steps into one marketplace.",
  "solution": "Customers search by location, start a conversation and make a booking. Providers can respond to requests, check earnings and review their wallet balance.",
  "features": [
    {
      "title": "Local search and booking",
      "description": "Afeez built location-based matching and separate booking views for customers and providers."
    },
    {
      "title": "Real-time communication",
      "description": "He used Socket.IO for chat and added notifications to keep both sides informed as a booking changes."
    },
    {
      "title": "Payments and wallet balances",
      "description": "He integrated Paystack into an escrow-style payment flow and built wallet balance tracking."
    }
  ],
  "engineering": "Afeez worked across React and Next.js interfaces, Node.js APIs and MongoDB. His work connected the details customers see with the requests and payments providers manage.",
  "evidence": "The provider dashboard shows active requests, completed jobs and orders alongside earnings and wallet balances. Afeez’s case study explains how the customer and provider workflows fit together.",
  "publicUrl": "https://servicexpressng.com/"
},

  {
    "slug": "esport-engine",
    "name": "ESPORT ENGINE",
    "relationship": "student",
    "contributorId": "agboola-afeez",
    "industry": "Sports technology",
    "solutionType": "Web application",
    "eyebrow": "Sports technology",
    "headline": "Follow a match from kick-off to the league table",
    "summary": "Afeez built views for fixtures, scores and standings so fans can follow teams across competitions.",
    "challenge": "Different leagues return match data in different formats. A missing score can look like a goalless draw.",
    "solution": "Afeez mapped incoming records to a common format and used fallback states when match information was missing.",
    "features": [
      {
        "title": "Match centre",
        "description": "Organised fixtures and score states into responsive cards."
      },
      {
        "title": "Team browsing",
        "description": "Connected team views to the relevant fixtures and standings."
      }
    ],
    "engineering": "React and TypeScript separate API data mapping from presentation. Tailwind CSS supports layouts for different screen sizes.",
    "evidence": "Open the match centre and compare the team and standings views. Live scores depend on the data provider.",
    "publicUrl": "https://engine4-0frontend.vercel.app/",
    "technologies": [
      "React",
      "TypeScript",
      "REST APIs",
      "Tailwind CSS"
    ],
    "caseStudy": "https://my-portfolio-afeez.vercel.app/projects/football-app"
  },
  {
    "slug": "hairxquisites",
    "name": "HairXquisites",
    "relationship": "student",
    "contributorId": "agboola-afeez",
    "industry": "E-commerce",
    "solutionType": "Web application",
    "eyebrow": "E-commerce",
    "headline": "From product search to a confirmed order",
    "summary": "Afeez worked on the storefront, checkout and order processing for a hair care business.",
    "challenge": "A payment provider can send the same confirmation twice. A repeat message should never create a second order.",
    "solution": "Afeez added server-side checks and designed repeated payment confirmations to resolve to the same order.",
    "features": [
      {
        "title": "Shopping and checkout",
        "description": "Built product browsing, category filters and account-based checkout."
      },
      {
        "title": "Order tracking",
        "description": "Connected payment confirmation with order history and inventory management."
      }
    ],
    "engineering": "Next.js and TypeScript support the storefront and APIs. Prisma connects order data to PostgreSQL, with Paystack handling payments.",
    "evidence": "The public site introduces the business. Afeez describes the order and stock workflows in his case study.",
    "publicUrl": "https://hairxquisitefrontend.vercel.app/",
    "technologies": [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Paystack",
      "Tailwind CSS"
    ],
    "caseStudy": "https://my-portfolio-afeez.vercel.app/projects/ecommerce-app"
  },
  {
    "slug": "ticp",
    "name": "TICP",
    "relationship": "student",
    "contributorId": "agboola-afeez",
    "industry": "Market data",
    "solutionType": "Web application",
    "eyebrow": "Market data",
    "headline": "Compare token prices and market movements",
    "summary": "Afeez is developing a dashboard for exploring digital asset prices, trading volume and price charts.",
    "challenge": "Market data changes frequently and arrives in different formats. Readers need to compare assets on a consistent basis.",
    "solution": "The public dashboard groups market figures by asset and provides category filters and candlestick views.",
    "features": [
      {
        "title": "Market overview",
        "description": "Organised prices, trading volume and market capitalisation in a single view."
      },
      {
        "title": "Portfolio tracking in development",
        "description": "Afeez is working on watch-only portfolio views and transaction monitoring."
      }
    ],
    "engineering": "Afeez describes a Next.js and TypeScript interface with a separate data layer for charting and wallet information.",
    "evidence": "The public preview shows the market interface. Wallet tracking and live data connections are still in development.",
    "publicUrl": "https://ti-cp.vercel.app/",
    "technologies": [
      "Next.js",
      "TypeScript",
      "Charting API"
    ],
    "caseStudy": "https://my-portfolio-afeez.vercel.app/projects/crypto-wallet-tracker",
    "inProgress": true
  },
{
  "slug": "circleup",
  "name": "CircleUp",
  "industry": "Productivity",
  "solutionType": "Coordination platform",
  "inProgress": true,
  "headline": "Bring plans, people and responsibilities together",
  "summary": "Michael leads development of CircleUp, a platform for coordinating tasks and responsibilities across personal, group and business workspaces.",
  "challenge": "Plans and decisions get scattered across conversations, making it hard to see who is responsible for each task.",
  "solution": "CircleUp separates personal, group and business workspaces. Each plan connects tasks, owners and conversations so teams can follow progress without mixing private work with shared decisions.",
  "features": [
    {
      "title": "Workspace architecture",
      "description": "Michael designs how plans, membership and permissions fit together across separate workspaces."
    },
    {
      "title": "Product and API design",
      "description": "He leads product planning, builds responsive interfaces and designs the APIs and data models behind them."
    },
    {
      "title": "Consent and access",
      "description": "He is developing role-based controls and consent-based messaging so people can decide how they collaborate."
    }
  ],
  "engineering": "Michael uses Next.js for the interface and NestJS for the backend, with Prisma and PostgreSQL for data modelling. He resolved a deployment failure by aligning the Node.js version and installing development dependencies for both the root project and its workspaces.",
  "evidence": "The public website explains the product and its planned workflows. Account access and collaboration features are still in development.",
  "technologies": [
    "React",
    "Next.js",
    "TypeScript",
    "NestJS",
    "Prisma",
    "PostgreSQL",
    "REST APIs",
    "Vercel"
  ],
  "publicUrl": "https://circleup-user-frontend.vercel.app/",
  "repoUrl": "https://github.com/SmartNOVA-Technology/circleup-user-frontend",
  "repoLabel": "View frontend on GitHub",
  "relationship": "student",
  "contributorId": "adeleke-segun-michael",
  "eyebrow": "Productivity"
},
{
  "slug": "frontend-resilience-lab",
  "name": "Frontend Resilience Lab",
  "industry": "Developer tools",
  "solutionType": "Interactive testing environment",
  "headline": "What happens when a request fails?",
  "summary": "Michael built an interactive lab for testing how interfaces respond to slow networks, errors, empty results and lost connections.",
  "challenge": "A dashboard can look complete when data is available but leave people unsure what to do when the network fails.",
  "solution": "Developers can configure a dashboard, choose a failure scenario and compare loading, success, error, empty and offline states without waiting for a real outage.",
  "features": [
    {
      "title": "Network simulation",
      "description": "Michael built configurable scenarios that let developers test how interfaces respond to delays and interruptions."
    },
    {
      "title": "Reusable components",
      "description": "He developed state-specific dashboard components, responsive navigation and a playground for comparing interface behaviour."
    },
    {
      "title": "Repeatable tests",
      "description": "He added presets, reports and locally saved preferences so developers can revisit a scenario."
    }
  ],
  "engineering": "The interface uses React and TypeScript with Vite. Shared scenario data persists in browser storage so the simulator and playground can use the same settings. The lab uses simulated data.",
  "evidence": "Open the demo to explore the scenario builder and network simulator. The repository includes the component API, TypeScript build checks and linting configuration.",
  "technologies": [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "Framer Motion",
    "React Router",
    "Lucide"
  ],
  "publicUrl": "https://frontendresilience-lab.vercel.app/",
  "repoUrl": "https://github.com/generalsmart01/frontendresilience-lab",
  "relationship": "student",
  "contributorId": "adeleke-segun-michael",
  "eyebrow": "Developer tools"
},
{
  "slug": "computer-care-system",
  "name": "Computer Care System",
  "industry": "IT services",
  "solutionType": "Booking and service management application",
  "headline": "Follow a repair from booking to service",
  "summary": "Michael built a full-stack application that connects customer bookings, device records and technician assignments.",
  "challenge": "A repair shop needs to know which device came in, who booked the service and which technician is responsible.",
  "solution": "Customers choose a service and book a repair. Technicians and administrators manage the work through separate role-based views linked to the same device and booking records.",
  "features": [
    {
      "title": "Role-based booking",
      "description": "Michael built customer, technician and administrator workflows with separate access permissions."
    },
    {
      "title": "Device records",
      "description": "He connected bookings and customer devices to persistent MongoDB records."
    },
    {
      "title": "Automated testing",
      "description": "He added unit, integration and end-to-end test scripts for the application."
    }
  ],
  "engineering": "Michael connected Next.js to MongoDB through Mongoose. He designed a repeatable setup process that can populate demo records without duplicating them each time it runs.",
  "evidence": "The website presents the service catalogue and booking entry point. The public repository includes Vitest, Playwright and production smoke-test scripts.",
  "technologies": [
    "Next.js",
    "React",
    "TypeScript",
    "MongoDB",
    "Mongoose",
    "Tailwind CSS",
    "Docker",
    "Vitest",
    "Playwright"
  ],
  "publicUrl": "https://computer-care-system.vercel.app/",
  "repoUrl": "https://github.com/generalsmart01/computer-care-system",
  "relationship": "student",
  "contributorId": "adeleke-segun-michael",
  "eyebrow": "IT services"
},
{
  "slug": "responsive-web-application-development",
  "name": "Responsive Web Application Development",
  "industry": "Information technology",
  "solutionType": "Web application",
  "relationship": "student",
  "contributorId": "bashorun-bimbola-rasheed",
  "eyebrow": "Responsive design",
  "headline": "One application across phones, tablets and desktops",
  "summary": "Bimbola built a responsive interface and connected it to backend services and a database. He handled planning, implementation and deployment checks.",
  "challenge": "People using a phone need access to the same information and services as desktop users. Navigation and page layouts also need to remain predictable when the application moves from development to deployment.",
  "solution": "Bimbola built reusable interface components that adapt to the available screen width. He connected them to backend functionality and a database, then checked navigation and core interactions across layouts.",
  "features": [
    {
      "title": "Responsive interface design",
      "description": "Bimbola built reusable components and adjusted their layout for different screen sizes."
    },
    {
      "title": "Backend and database integration",
      "description": "He connected the interface to application logic and persistent data."
    },
    {
      "title": "Deployment and troubleshooting",
      "description": "He reviewed navigation, tested core interface behaviour and investigated deployment issues."
    }
  ],
  "engineering": "Bimbola organised the interface into reusable components and checked how they behaved across screen sizes and deployment environments. He kept credentials out of client-facing code through deployment configuration.",
  "evidence": "Bimbola reports reviewing responsiveness, navigation and core interactions during deployment. The illustration shows how a layout adapts across devices.",
  "disclosure": "This summary is based on the developer’s account. No public demo, source code or test reports are available for review.",
  "technologies": [
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "PHP",
    "Laravel",
    "SQL",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Bootstrap",
    "Vercel",
    "GitHub"
  ]
},
{
  slug:"stocktrace",name:"StockTrace",
  repoUrl:"https://github.com/emmanculate/stocktrace-inventory",
  repoLabel:"View StockTrace on GitHub",
  relationship:"student",industry:"Retail & inventory management",
  contributorId:"omojuwa-emmanuel-oluwagbenga",credit:"Individual project",
  solutionType:"Inventory analytics dashboard",eyebrow:"Branch inventory data architecture",
  headline:"Could another branch fill the shortage before you place an order?",
  summary:"Gbenga drew on his experience managing a building materials store to explore how managers can trace shortages and compare stock across branches.",
  challenge:"A company-wide total can hide a shortage at one store. Duplicate sales and transfers counted as revenue can also distort the figures a manager uses to reorder.",
  solution:"The dashboard shows balances by branch and product. Managers can trace each movement, review rejected records and check how much a nearby branch can spare above its target.",
  features:[
    {title:"Inventory analysis",description:"Gbenga chose the data architecture focus and drew on his retail experience to frame the branch inventory problem."},
    {title:"Data validation",description:"The importer separates invalid records from accepted events and keeps the reason for each rejection."},
    {title:"Balanced transfers",description:"One transfer generates two equal and opposite movements without adding to sales revenue."}
  ],
  engineering:"Python checks the incoming records. SQLite calculates balances for each product at each branch. The dashboard shows the underlying movements so a manager can investigate a low balance.",
  technologies:["Python","SQL","SQLite","HTML","CSS","JavaScript"],
  evidence:"In a fictional dataset, Bodija has 14 bags of cement against a target of 45. Moving 31 from Jericho would leave Jericho with 55 bags, ten above its own target. The build accepted 790 of 795 records, flagged seven low balances and passed all 12 supplied tests.",
  disclosure:"This case study uses fictional inventory records. Each suggested transfer needs a separate availability check."
},
{
  slug:"boardflow", name:"BoardFlow", country:"Nigeria", relationship:"student",
  industry:"Outdoor advertising", solutionType:"Booking and collections dashboard",
  contributorId:"omojuwa-emmanuel-oluwagbenga", credit:"Individual project",
  repoUrl:"https://github.com/emmanculate/boardflow", repoLabel:"View BoardFlow on GitHub",
  eyebrow:"Billboard bookings and collections",
  headline:"Which bookings make the best use of the same 14 days?",
  summary:"Gbenga’s BoardFlow case study helps an advertising team compare competing offers, check billboard availability and follow up on overdue payments across four sites in Ibadan.",
  challenge:"Two advertisers may want the same side of a billboard on overlapping dates. The sales team needs to account for existing bookings, maintenance and unpaid invoices before accepting an offer.",
  solution:"BoardFlow tracks each side of a billboard separately. A calendar shows confirmed campaigns and proposed bookings, while a collections report matches receipts to contracts and highlights overdue balances.",
  features:[
    {title:"Modelling billboard availability",description:"Gbenga’s case study treats each side of a billboard as a separate space. A booking on one side leaves the other available."},
    {title:"Comparing offers",description:"The team can compare a single long campaign with several shorter bookings for the same dates."},
    {title:"Checking payments",description:"A receipt history explains each outstanding balance. Duplicate receipts are flagged before they inflate collections."}
  ],
  engineering:"Python prepares the records for a SQLite database. SQL queries connect bookings, maintenance periods and receipts. The offline dashboard lets reviewers compare schedules, inspect individual contracts and export filtered results.",
  technologies:["Python","SQLite","SQL","HTML","CSS","JavaScript"],
  evidence:"In the sample schedule for Akala Link, two weekly offers total ₦510,000 against ₦420,000 for one fortnight. The shorter campaigns could earn ₦90,000 more in gross fees if the team can change the artwork overnight.",
  disclosure:"The case study uses fictional records. The projected difference excludes installation costs and assumes the advertisers pay in full."
}
];
export function projectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function contributorIds(project: Project) {
  return Array.from(new Set([...(project.contributorId ? [project.contributorId] : []), ...(project.collaborators || [])]));
}

export function portfolioCard(project:Project):Project {
  return project.portfolio ? {...project,...project.portfolio} : project;
}

export function portfolioLink(project:Project) {
  return "/projects/"+project.slug+(project.portfolio?"#contribution":"");
}

export function portfolioFor(id: string) {
  return projects.filter(project => (project.relationship === "student" || project.portfolio) && contributorIds(project).includes(id)).map(portfolioCard);
}
