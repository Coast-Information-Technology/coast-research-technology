export const capabilities = [
  {
    title: "Develop Capability",
    description: "We train people to understand technology, think independently, identify problems, and build practical solutions.\n\nThrough guided learning, real-world projects, repeated practice, technical reviews, and corrections, we help learners develop skills they can confidently apply beyond the classroom.",
    label: "Explore Training", href: "/training", number: "01",
  },
  {
    title: "Demonstrate Capability",
    description: "CRT independently designs, builds, maintains, and improves technology systems for businesses and organizations across Nigeria and the United Kingdom.\n\nWe take security as seriously as functionality. We design safeguards around the risks of each task so people can work easily while sensitive information and actions stay protected.\n\nOur engineering experience also helps inform the practical standards we teach, while training remains a distinct activity focused on developing people.",
    label: "Explore Systems Engineering", href: "/systems-engineering", number: "02",
  },
  {
    title: "Extend Capability",
    description: "Developing technical skills is only the beginning. Those skills become more valuable when people use them to solve problems, build products, support organizations, and contribute to society.\n\nCRT helps people who have demonstrated practical ability explore different paths. They may pursue employment with other companies, start their own technology businesses, work independently, or contribute to meaningful projects.\n\nSelected CRT trainees and graduates may also be considered for technical roles within the Coast group of technology and business companies, where opportunities are available.\n\nSuch opportunities are not automatic. Selection is based on demonstrated skills, professional readiness, potential, organizational needs, and the individual's interest. Coast companies retain discretion over recruitment and selection.\n\nOur goal is to develop people who have the skills and freedom to build their own future.",
    label: "Explore Talent", href: "/talent", number: "03",
  },
];

export const disciplines = [
  ["Software Systems", "/training/software-development"],
  ["Cyber Security", "/training/cyber-security"],
  ["Data Science & AI", "/training/data-science-ai"],
  ["Data Analytics", "/training/data-analytics"],
  ["Database Administration", "/training/database-administration"],
  ["Mobile Application Development", "/training/mobile-development"],
] as const;

export const engineering = ["Software Systems", "Automation & Workflows", "APIs & Integrations", "Infrastructure & Cloud"];
export const evidence = [
  { title: "CRT Systems", description: "Evidence that CRT builds.", href: "/projects?category=crt" },
  { title: "Client Systems", description: "Evidence that CRT delivers.", href: "/projects?category=client" },
  { title: "Student Systems", description: "Evidence that CRT develops capability.", href: "/projects?category=student" },
  { title: "Research & Exploration", description: "Future", href: "/projects?category=research" },
];
export const verification = [
  ["Certificate Verification", "/verify"],
  ["Public Verification Profiles", "/verification"],
  ["QR Verification", "/verification"],
  ["Capability Verification", "/verification"],
] as const;
