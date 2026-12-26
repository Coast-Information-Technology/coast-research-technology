export const capabilities = [
  { title: "Develop Capability", description: "Structured technical training focused on implementation, projects, correction, and real-world problem solving.", label: "Explore Training", href: "/training", number: "01" },
  { title: "Demonstrate Capability", description: "Engineering work that applies technical capability to solve real-world problems.", label: "Explore Systems Engineering", href: "/systems-engineering", number: "02" },
  { title: "Extend Capability", description: "Approved and curated talent whose capability creates value within organizations and communities.", label: "Explore Talent", href: "/talent", number: "03" },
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

