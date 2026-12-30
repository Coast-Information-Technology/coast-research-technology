// lib/programme-guides.ts
// Public examples only. Project briefs and teaching milestones stay in the learning platform.
type Guide = {
  role: string;
  lead: string;
  question: string;
  judgement: string;
  work: string;
  value: string;
  practice: string;
  team: string;
  fit: string;
  stages: string[];
  focus: string;
  skills: string[];
  tools: string[];
  review: string;
  projects: string[];
  evidence: string;
  faqs: [string, string][];
};
export const guides: Record<string, Guide> = {
  "mobile-development": {
    role: "Mobile application developer",
    lead: "Build apps for Android and iOS with Flutter and Dart. Learn how to keep a customer’s work safe when the network drops, a screen closes or a request takes too long.",
    question: "Did the booking go through?",
    judgement:
      "A passenger taps Reserve just as the connection drops. Before offering another attempt, the app needs to check whether a seat was already reserved.",
    work: "Turn tasks such as booking a seat or recording a delivery into screens that work together on a phone. Decide what the device remembers and what the server must confirm.",
    value:
      "A clear status helps a customer avoid a duplicate booking and gives support staff a record they can check.",
    practice:
      "Test with a slow connection, a small screen and denied permissions. Reproduce faults on a device and verify the fix before preparing a release.",
    team: "Work with designers on accessibility, backend developers on shared records and support teams on the information needed to resolve issues.",
    fit: "You like thinking through what a person sees, taps and expects next. This path suits beginners and web developers interested in building for phones.",
    stages: [
      "Dart programming",
      "Flutter interfaces",
      "Connected mobile apps",
      "Mobile engineering",
      "Mobile technical leadership",
    ],
    focus:
      "Build and test complete user journeys, connect them to services and prepare an app for release. Leading a mobile platform takes further experience with real users and releases.",
    skills: [
      "Write Dart logic and build reusable Flutter screens that adapt to different devices.",
      "Manage navigation, forms and the information each screen needs to remember.",
      "Connect to APIs, store local data and handle sign-in, permissions and interrupted requests.",
      "Debug on a device or emulator, test key journeys and prepare a release checklist.",
    ],
    tools: ["Dart", "Flutter", "Flutter DevTools", "Git", "REST APIs"],
    review:
      "Show what happens when a customer leaves a booking halfway through and comes back. Explain how you checked the final booking status.",
    projects: [
      "A service booking app with rescheduling",
      "A field reporting app that saves drafts offline",
      "A delivery tracker with status updates",
    ],
    evidence:
      "A working app demonstration, test results and a release checklist.",
    faqs: [
      [
        "Do I need to know Dart already?",
        "No. You start with programming fundamentals in Dart and use Flutter to turn that logic into screens.",
      ],
      [
        "Will I build for Android and iOS?",
        "Flutter lets you share much of the app across both platforms. Android and iOS still need separate testing. Local iOS builds require a Mac with Xcode. Ask CRT about device access before enrolment.",
      ],
      [
        "Will my app appear in an app store?",
        "You learn release preparation. Publishing depends on developer accounts, store requirements and review. Store publication is separate from programme completion.",
      ],
    ],
  },
  "software-development": {
    role: "Full-stack software developer",
    lead: "Learn to build websites and business applications, from the screens people use to the rules and records behind them. Test, deploy and improve the systems you build.",
    question: "Who can approve a refund?",
    judgement:
      "Hiding the approval button changes the screen. A developer must also check permission on the server and keep a record of who approved the refund.",
    work: "Translate how a business operates into screens, permissions, data structures and services. Follow a request through the whole system when something goes wrong.",
    value:
      "A well-designed approval process gives staff clear responsibilities and lets a business explain how a decision was made.",
    practice:
      "Review a requirement with users, test normal and exceptional cases, and trace faults across the interface, application and database.",
    team: "Coordinate with product owners, designers, database specialists, security teams and the people who run the application.",
    fit: "You enjoy breaking a problem into steps and building something people can use. Beginners, aspiring product founders and programmers who want to deliver complete systems can start here.",
    stages: [
      "Programming",
      "Software development",
      "Software engineering",
      "Technology leadership",
      "CTO responsibilities",
    ],
    focus:
      "Develop full-stack applications and practise system design, architecture, testing, deployment and DevOps. Technical leadership also requires experience making decisions across teams and operating systems over time.",
    skills: [
      "Map a client’s workflow and design accessible interfaces that reflect the organisation’s brand.",
      "Build frontend and backend services, APIs and role-based access controls.",
      "Model database relationships, design for efficiency and diagnose slow or unreliable existing systems.",
      "Integrate, test, document and deploy a complete application using version control.",
    ],
    tools: [
      "HTML & CSS",
      "JavaScript",
      "TypeScript",
      "React / Next.js",
      "Node.js",
      "Express / NestJS",
      "SQL",
      "MongoDB",
      "Git & GitHub",
      "Canva",
    ],
    review:
      "Walk an instructor through a request from screen to database. Demonstrate that an unauthorised user cannot approve it and explain how you tested that rule.",
    projects: [
      "A staff task and approvals portal",
      "An inventory and order management system",
      "A customer service dashboard",
    ],
    evidence:
      "An application demonstration, architecture diagrams, code samples and deployment notes.",
    faqs: [
      [
        "Can I start without writing code before?",
        "Yes. You begin with problem-solving and programming foundations before connecting interfaces, databases and services.",
      ],
      [
        "Will I work on existing software?",
        "You learn to investigate behaviour, identify inefficient code or queries and verify the result of an improvement.",
      ],
      [
        "Does full-stack include deployment?",
        "Yes. You practise integrating the parts of an application, preparing a release and checking how it behaves after deployment.",
      ],
    ],
  },
  "database-administration": {
    role: "Database administrator",
    lead: "Learn to organise, protect and recover the records that businesses depend on. Practise keeping databases reliable as applications and teams grow.",
    question: "Can yesterday’s records be restored?",
    judgement:
      "A backup job reports success. The useful test is whether the team can restore the records, check their accuracy and explain what would be missing.",
    work: "Manage databases, control access, monitor performance and plan how to recover data after an incident.",
    value:
      "Reliable records let staff fulfil orders, reconcile transactions and continue working after disruption.",
    practice:
      "Study logs and query plans, rehearse changes on a safe copy and verify a restore before reporting success.",
    team: "Work with developers on data models, infrastructure teams on storage and business owners on recovery priorities.",
    fit: "You like organising information, finding inconsistencies and checking that a system can recover. You can start without previous database experience.",
    stages: [
      "Data modelling and SQL",
      "Database administration",
      "Performance and recovery",
      "Database reliability",
      "Data platform leadership",
    ],
    focus:
      "Practise day-to-day administration, performance checks, backup and recovery. Running critical multi-site databases calls for further operational experience.",
    skills: [
      "Model relationships and use constraints to protect records from inconsistent updates.",
      "Administer relational and document databases and assign appropriate permissions.",
      "Read logs and query plans, evaluate indexes and verify performance changes.",
      "Plan backups, practise recovery and explain replication and cloud deployment choices.",
    ],
    tools: ["PostgreSQL", "MySQL", "MongoDB", "SQL"],
    review:
      "Restore a set of records in a practice environment, reconcile totals and explain how you know the recovered data is usable.",
    projects: [
      "A stock and orders database",
      "A permissions review for staff records",
      "A recovery exercise for a booking service",
    ],
    evidence:
      "A data model, access plan, performance findings and a tested recovery report.",
    faqs: [
      [
        "How does this differ from Data Analytics?",
        "Database administrators keep records available, accurate and protected. Analysts use those records to answer business questions.",
      ],
      [
        "Will I practise recovery?",
        "Yes. You work with backups and restores and check the recovered records in a controlled environment.",
      ],
      [
        "Does the programme cover more than SQL?",
        "Yes. You also work with document databases, permissions, monitoring and database operations.",
      ],
    ],
  },
  "cyber-security": {
    role: "Cybersecurity analyst",
    lead: "Learn to recognise risks, review security alerts and protect the systems and information people rely on. Practise explaining what happened and what to do next.",
    question: "Is an unusual sign-in an incident?",
    judgement:
      "A staff member signs in from an unfamiliar location. An analyst checks the account history and supporting records before deciding whether to escalate.",
    work: "Identify important assets, review access, monitor events and help an organisation respond to incidents in authorised environments.",
    value:
      "Careful investigation protects users while reducing unnecessary interruptions to their work.",
    practice:
      "Record the evidence, separate confirmed events from assumptions and explain the priority of each recommended action.",
    team: "Work with network engineers, software developers, database administrators and managers to understand exposure and coordinate responses.",
    fit: "You are curious about how systems behave and willing to document evidence carefully. You can begin without programming or security experience.",
    stages: [
      "Systems and networking",
      "Security operations",
      "Incident analysis",
      "Security engineering",
      "Security leadership",
    ],
    focus:
      "Learn defensive monitoring, risk assessment and response in supervised environments. Independent incident command and security architecture require additional operational experience.",
    skills: [
      "Map systems, accounts and sensitive records to an asset inventory.",
      "Review network, Linux and database access controls and document risks.",
      "Interpret security logs, prioritise alerts and use simple scripts to organise records.",
      "Prepare incident reports and recommend proportionate safeguards in supervised simulations.",
    ],
    tools: [
      "Linux",
      "Networking",
      "Security logs",
      "Risk registers",
      "Scripting",
      "SOC workflows",
    ],
    review:
      "Review a simulated alert, prepare an incident timeline and explain which evidence supports escalation.",
    projects: [
      "An access review for a simulated organisation",
      "A risk register for a business application",
      "A security operations incident report",
    ],
    evidence:
      "An asset inventory, risk register and documented incident assessment using safe sample data.",
    faqs: [
      [
        "Do I need networking experience?",
        "No. The programme introduces networks, operating systems and the way applications store information.",
      ],
      [
        "Where will I practise?",
        "You use authorised, supervised exercises and internal simulations. These include the reporting and team responsibilities of security work.",
      ],
      [
        "Does this include Security+ or CEH certification?",
        "The programme supports preparation for relevant topics. External certification exams and credentials are separate from CRT’s practical assessment.",
      ],
    ],
  },
  "data-analytics": {
    role: "Data analyst",
    lead: "Turn everyday business records into clear answers. Learn to check figures, build dashboards and recommend what a team should do next.",
    question: "Why did sales fall on Friday?",
    judgement:
      "Before advising a shop to change its prices, check for missing receipts, returns and stock shortages. Each explanation leads to a different decision.",
    work: "Clarify a business question, gather the right records, check their quality and communicate findings to the people making the decision.",
    value:
      "A reliable comparison helps a business decide where to restock, investigate delays or change a process.",
    practice:
      "Agree on what a measure means, reconcile totals with the source and make the calculation easy for another analyst to reproduce.",
    team: "Work with operations, finance and database teams to resolve conflicting figures and decide how a report should be used.",
    fit: "You enjoy spotting patterns, asking why numbers changed and explaining your findings. No previous coding experience is needed.",
    stages: [
      "Spreadsheets and data quality",
      "SQL and reporting",
      "Business intelligence",
      "Specialist analytics",
      "Analytics leadership",
    ],
    focus:
      "Develop repeatable analyses, reports and recommendations. Leading an analytics function requires wider experience setting measures and managing decisions across teams.",
    skills: [
      "Clean inconsistent records and reconcile totals across spreadsheets and databases.",
      "Join tables in SQL, model relationships and check why a query runs slowly.",
      "Build interactive Power BI reports and use Python to explore larger datasets.",
      "Present a recommendation, explain its limits and document the calculations.",
    ],
    tools: ["Excel", "Google Sheets", "SQL", "Power BI", "DAX", "Python"],
    review:
      "Reconcile dashboard totals against raw records, investigate a mismatch and present a recommendation to a business owner.",
    projects: [
      "A sales and returns dashboard",
      "A stock shortage analysis",
      "A customer retention report",
    ],
    evidence:
      "An interactive dashboard, documented analysis and a decision brief.",
    faqs: [
      [
        "Do I need to know Python?",
        "No. You build from spreadsheet analysis and work towards repeatable queries and Python analysis.",
      ],
      [
        "Will I learn to explain my findings?",
        "Yes. You practise explaining a result, its limitations and the business decision it could support.",
      ],
      [
        "Should I choose Data Science & AI instead?",
        "Choose analytics if you want to investigate performance and communicate results. Consider Data Science & AI if your focus is building and evaluating predictive models.",
      ],
    ],
  },
  "data-science-ai": {
    role: "Data scientist and applied AI practitioner",
    lead: "Learn to use evidence to make predictions, compare models and decide when an AI feature is useful enough to put into a working system.",
    question: "How much stock should a shop order?",
    judgement:
      "Compare a forecast with a simple estimate using past sales. Check which mistakes cost the shop more and where a human should review the prediction.",
    work: "Frame a question, prepare reliable data, test predictions against unseen examples and explain where a model is likely to fail.",
    value:
      "A tested forecast can help a team balance shortages against the cost of unsold stock.",
    practice:
      "Check the quality of the source data, compare with a simple baseline and record assumptions so another person can reproduce the work.",
    team: "Work with domain specialists on the cost of errors, engineers on integration and analysts on monitoring results.",
    fit: "You enjoy asking how reliable a prediction is and are willing to practise maths and programming. The programme introduces both from the foundations.",
    stages: [
      "Data and statistics",
      "Predictive modelling",
      "Applied AI systems",
      "Machine learning engineering",
      "AI technical leadership",
    ],
    focus:
      "Build and evaluate models and connect a prediction to a practical workflow. Operating large-scale AI services and leading research require further study and experience.",
    skills: [
      "Prepare data using SQL and Python and identify missing or misleading records.",
      "Use statistics to establish a baseline, train models and compare results.",
      "Investigate errors, test for bias and explain when a prediction needs human review.",
      "Connect a model to an application workflow and document how to repeat the evaluation.",
    ],
    tools: [
      "Python",
      "SQL",
      "Data visualisation",
      "Regression",
      "Classification",
      "APIs",
    ],
    review:
      "Compare a model with a simple forecast on new observations. Show the largest errors and recommend when a person should check the result.",
    projects: [
      "A demand forecast for a retailer",
      "A support request classifier",
      "An evaluation of delivery time predictions",
    ],
    evidence:
      "A reproducible analysis, model evaluation and a demonstration of the prediction in use.",
    faqs: [
      [
        "How much maths do I need?",
        "You should be ready to practise numerical reasoning. You develop the statistical foundations needed to interpret model results.",
      ],
      [
        "Does the programme cover programming?",
        "Yes. You use Python and SQL to prepare records, analyse patterns and test predictions.",
      ],
      [
        "How do I know whether a model is useful?",
        "You compare it with a simpler method and consider the practical consequences of errors before recommending its use.",
      ],
    ],
  },
};
