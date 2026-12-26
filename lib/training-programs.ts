export type Program = {
  slug: string; title: string; identity: string; intro: string; audience: string[];
  purpose: string; capabilities: string[]; progression: string[]; coverage: string[];
  growth: string; perspective: string; project: string;
};

export const programs: Program[] = [
  {
    "slug": "software-development",
    "title": "Software Development",
    "identity": "Full-Stack Software and Systems Developer",
    "intro": "Learn how to reason about business problems, model systems, develop interfaces and services, manage databases, integrate APIs and deliver maintainable applications.",
    "audience": [
      "Beginners seeking a structured entry into software engineering",
      "Developers wanting to move from isolated coding exercises to complete systems",
      "Builders preparing for professional delivery or independent products"
    ],
    "purpose": "Develop the ability to design, implement, test, document and deliver useful software systems rather than merely reproduce tutorials.",
    "capabilities": [
      "Requirements analysis and system decomposition",
      "Frontend interfaces, accessibility and usability",
      "Backend services, APIs and business logic",
      "Relational and document databases, data modelling and query design",
      "Authentication, secure coding, testing and debugging",
      "Deployment, collaboration, documentation and support"
    ],
    "progression": [
      "Programming and development foundations",
      "Frontend and backend implementation",
      "Full-stack integration and practical systems delivery",
      "Professional project ownership and continued specialization"
    ],
    "coverage": [
      "Systems thinking, requirements, version control and developer workflow",
      "HTML, CSS, JavaScript, TypeScript and React/Next.js concepts",
      "Node.js, Express/NestJS concepts and APIs",
      "SQL, PostgreSQL/MySQL concepts, MongoDB and data architecture",
      "Authentication, authorization, data validation and software testing",
      "Deployment, monitoring, documentation, code reviews and capstone"
    ],
    "growth": "Progress toward software engineering, frontend/backend specialization, technical product development, systems design or independent software delivery.",
    "perspective": "We do not just teach you to write code. We teach you to reason about systems, make decisions and build solutions that work in real settings.",
    "project": "A documented, working application with interface, API, database, authentication, testing and deployment evidence."
  },
  {
    "slug": "cyber-security",
    "title": "Cyber Security",
    "identity": "Security Analyst and Systems Protection Practitioner",
    "intro": "Study how connected systems operate, where vulnerabilities arise, and how security professionals identify risks, investigate incidents, and protect information and infrastructure.",
    "audience": [
      "Beginners preparing for structured security practice",
      "IT or development learners seeking security foundations",
      "Aspiring defenders who want evidence-led analysis and reporting skills"
    ],
    "purpose": "Build disciplined defensive capability through systems understanding, risk assessment, controlled labs and security documentation.",
    "capabilities": [
      "Security foundations, responsible practice and threat modelling",
      "Networking, Linux and operating-system awareness",
      "Vulnerability identification and risk prioritization",
      "SOC workflows, event analysis and incident response",
      "Security scripting and safe lab exercises",
      "Security controls, documentation and audit awareness"
    ],
    "progression": [
      "IT and security foundations",
      "Security operations and defensive analysis",
      "Supervised simulations and evidence-based reporting",
      "Further SOC, governance, incident response or specialist training"
    ],
    "coverage": [
      "Networking concepts, Linux, identity and access control",
      "System and data architecture, database security basics",
      "Threat modelling, asset inventory and risk registers",
      "Log interpretation, SOC processes, response reports",
      "Blue-team fundamentals and carefully bounded red-team concepts",
      "Security+, CEH topic awareness and ethical certification preparation"
    ],
    "growth": "Further specialization can include security operations, engineering, governance, threat analysis, secure infrastructure or relevant external certification examinations.",
    "perspective": "Security knowledge is more useful when you understand the systems being protected and can explain evidence, decisions and corrective actions.",
    "project": "A supervised security-assessment or incident-analysis simulation with risk register, evidence log, recommendations and incident report."
  },
  {
    "slug": "data-science-ai",
    "title": "Data Science & AI",
    "identity": "Data Scientist and Applied AI Systems Practitioner",
    "intro": "Learn to investigate data, formulate analytical questions, build models and evaluate how machine-learning and AI components fit into useful systems.",
    "audience": [
      "Analytical beginners with an interest in data and applied AI",
      "Developers and analysts progressing toward predictive modelling",
      "Professionals seeking to understand evidence and model limitations"
    ],
    "purpose": "Develop the capability to use data and applied AI responsibly to address practical problems, with attention to quality, evaluation and interpretation.",
    "capabilities": [
      "Problem framing and exploratory analysis",
      "Python-based data preparation and modelling",
      "Statistics and measurable evaluation",
      "Machine-learning workflow and baseline models",
      "AI application integration and responsible use",
      "Communication of findings, limitations and implementation"
    ],
    "progression": [
      "Quantitative and programming foundations",
      "Analysis, feature preparation and modelling",
      "Validation, explanation and applied systems exercises",
      "Further AI engineering, machine learning or research learning"
    ],
    "coverage": [
      "Python for data, data cleaning and EDA",
      "SQL and datasets, sampling and statistical reasoning",
      "Regression, classification and validation principles",
      "Model evaluation, error analysis and responsible AI",
      "Applied AI workflows, APIs and project documentation",
      "Presenting decisions, limitations and reproducible results"
    ],
    "growth": "Continue into data science, machine learning, AI application engineering, data engineering foundations or further specialist study.",
    "perspective": "AI capability requires understanding the data, assumptions and system boundaries—not just calling a model API.",
    "project": "An end-to-end applied-data project with reproducible dataset preparation, baseline model, evaluation and presentation of limitations."
  },
  {
    "slug": "data-analytics",
    "title": "Data Analytics",
    "identity": "Data Analyst and Business Intelligence Practitioner",
    "intro": "Learn to transform raw datasets into defensible analyses, dashboards and explanations that inform real organizational decisions.",
    "audience": [
      "Beginners entering data and reporting work",
      "Professionals improving business analysis and reporting",
      "Learners who want a practical bridge toward advanced data disciplines"
    ],
    "purpose": "Develop practical analytical reasoning from data cleaning through SQL, visualization, reporting and communication.",
    "capabilities": [
      "Spreadsheet analysis and quality checks",
      "SQL querying, joins and data interpretation",
      "Data modelling and organization",
      "Python analytical workflows",
      "Power BI reporting and dashboard design",
      "Decision-focused communication and documentation"
    ],
    "progression": [
      "Data literacy and spreadsheet workflows",
      "SQL and data modelling",
      "Dashboarding, Python and analysis",
      "Portfolio reporting and possible advanced data specialization"
    ],
    "coverage": [
      "Excel/Google Sheets for analysis and cleaning",
      "SQL querying, aggregation, joins and quality validation",
      "Relational concepts and introductory performance awareness",
      "Power BI data preparation, DAX fundamentals and visualization",
      "Python data analysis, charts, exploratory analysis",
      "Report writing, stakeholder requirements and presentation"
    ],
    "growth": "Progress toward business intelligence, reporting, product analytics, operations analytics, advanced SQL or further data-science training.",
    "perspective": "A dashboard is only useful when the underlying data is trustworthy and the questions it answers are clearly understood.",
    "project": "A source-to-report analytics project with cleaned data, documented SQL, an interactive dashboard and a decision memo."
  },
  {
    "slug": "database-administration",
    "title": "Database Administration",
    "identity": "Database Administrator and Data Systems Practitioner",
    "intro": "Understand the data layer behind applications and develop disciplined approaches to design, query performance, security, resilience and operations.",
    "audience": [
      "Beginners interested in database systems and administration",
      "Developers who want deeper data architecture capability",
      "IT staff seeking reliable database operations skills"
    ],
    "purpose": "Build competence in designing, operating, securing, diagnosing and improving data systems used by applications.",
    "capabilities": [
      "Relational and document data modelling",
      "SQL and NoSQL database operations",
      "Indexing, optimization and query analysis",
      "Backup, recovery and resilience practices",
      "Roles, permissions and data protection",
      "Monitoring, incident diagnosis and documentation"
    ],
    "progression": [
      "Database principles and modelling",
      "Practical database administration and security",
      "Performance, reliability and recovery exercises",
      "Specialization in production operations or data architecture"
    ],
    "coverage": [
      "PostgreSQL, MySQL and SQL administration",
      "MongoDB and document modelling",
      "Schema design, indexes, migrations and constraints",
      "Role-based access, security and auditing",
      "Backup, restore, recovery testing and replication foundations",
      "Logs, monitoring, performance troubleshooting and project work"
    ],
    "growth": "Progress toward DBA, database reliability, data platform operations, database engineering, architecture or cloud data infrastructure.",
    "perspective": "A reliable system depends on how its data is structured, protected, optimized and recovered—not just where it is stored.",
    "project": "A documented database deployment with schema model, query optimization evidence, access controls, backup and recovery demonstration."
  },
  {
    "slug": "mobile-development",
    "title": "Mobile Application Development",
    "identity": "Mobile Application Developer and Connected Systems Builder",
    "intro": "Learn to design useful mobile experiences and connect them to APIs, identity services, databases and reliable application workflows.",
    "audience": [
      "Beginners interested in building phone-based applications",
      "Developers moving from web to mobile interfaces",
      "Independent builders planning mobile products"
    ],
    "purpose": "Develop the ability to plan, implement, test and maintain mobile applications connected to real services.",
    "capabilities": [
      "Mobile product planning and user journeys",
      "Responsive mobile interfaces and interaction design",
      "State management, validation and navigation",
      "Backend/API integration and authentication",
      "Testing, debugging, device constraints and performance",
      "Deployment workflow and maintainability"
    ],
    "progression": [
      "Programming and interface foundations",
      "Mobile UI and interaction",
      "Data, API and app integration",
      "Testing, release preparation and continued platform specialization"
    ],
    "coverage": [
      "Mobile development fundamentals and platform concepts",
      "Component-based UI, routing and state",
      "Forms, permissions, accessibility and error states",
      "API consumption, local storage and authentication",
      "Debugging, performance and security considerations",
      "Version control, testing, deployment preparation and capstone"
    ],
    "growth": "Continue into Android/iOS specialisms, cross-platform application development, mobile architecture or independent product delivery.",
    "perspective": "A useful mobile application is not simply a screen. It is a reliable user experience connected to data, workflows and supportable systems.",
    "project": "A mobile application prototype connected to a documented service, with user journeys, validation, testing and a release checklist."
  }
];

export const programBySlug: Record<string, Program> = Object.fromEntries(programs.map((program) => [program.slug, program]));

export const trainingPolicy = {
  professionalDuration: "7 months",
  delivery: "Physical, instructor-led training in Ibadan, Nigeria",
  days: "Weekdays only — no weekend classes",
  laptop: "A personal laptop is required",
  cohort: "Small, supervised cohorts",
  projects: "Hands-on exercises, feedback, practical assignments and capstone work",
  certificate: "Certificate of completion subject to satisfying CRT's programme requirements",
  prices: "Confirm current tuition and installment arrangements with CRT admissions",
  schedule: "Intake dates and session schedules are confirmed by admissions",
} as const;
