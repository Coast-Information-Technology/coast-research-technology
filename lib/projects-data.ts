export type ProjectCategory = "client" | "coast" | "student";
export type Project = {
  slug: string;
  name: string;
  country?: "Nigeria" | "United Kingdom";
  contributorId?: string;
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
    slug:"crt-web-application",country: "Nigeria", name:"CRT Web Application",relationship:"coast",industry:"Education & careers",solutionType:"Institutional platform",
    eyebrow:"CRT engineering · institutional operations",
    headline:"Technology for Training, Administration and Capability Evidence.",
    summary:"CRT's full production-application initiative connecting admissions, training operations, institutional administration, communication and evidence of student capability.",
    challenge:"A practical technology institution needs joined-up operations that support learners, staff, admissions, training delivery and verified records.",
    solution:"CRT's own application architecture organizes training, administration and communication into connected processes that support its engineering-first approach to education.",
    features:[
      {title:"Admissions and operations",description:"Structured inquiry, application and student administration workflows."},
      {title:"Training management",description:"Learning and training operations linked to programme participation."},
      {title:"Communication",description:"Integrated operational email and notification workflows."},
      {title:"Capability evidence",description:"Project and certificate records designed for meaningful verification."}
    ],
    engineering:"This is the full institutional application, not the obsolete earlier MVP concept. Public portfolio descriptions should not expose internal security design or unpublished business specifications.",
    evidence:"Approved system architecture, API business rules, and frontend standards define the scope. Features not yet independently confirmed in production are described as architecture rather than measured outcomes."
  },
  {
    slug:"padeespace", name:"PadeeSpace", relationship:"student", industry:"Education & careers",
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
    slug:"dailyclose", name:"DailyClose", relationship:"student", industry:"Business services",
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
];

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
