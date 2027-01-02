export function shareImage(path: string) {
  return new URL(path, process.env.CRT_MEDIA_ORIGIN || "https://coastresearchtechnology.com").href;
}

// Page-specific artwork is stored under public/media/social/v2 with the route as its filename.
// Unknown routes fall back to their section so new records never point at missing artwork.
const labels: Record<string,string> = {
  "/": "Systems Built. Capability Developed. | Coast Research Technology",
  "/verification": "Check a certificate or ID card | Coast Research Technology",
  "/talent": "Find talent for your team | Coast Research Technology",
  "/projects": "Different Challenges. Real Technology Solutions. | Coast Research Technology",
  "/projects/asancha": "Asancha | Coast Research Technology",
  "/projects/techedu-solution": "TechEdu Solution | Coast Research Technology",
  "/projects/sharpcredit": "SharpCredit | Coast Research Technology",
  "/projects/sparkling-wave": "Sparkling Wave | Coast Research Technology",
  "/projects/hysync-global": "Hysync Global | Coast Research Technology",
  "/projects/conceptual-integrated-consulting": "Conceptual Integrated Consulting (CICL) | Coast Research Technology",
  "/projects/noornest-cleaning": "Noornest Cleaning | Coast Research Technology",
  "/projects/coastlink24": "CoastLink24 | Coast Research Technology",
  "/projects/coast-infrastructure-systems": "Coast Infrastructure Systems Limited | Coast Research Technology",
  "/projects/padeespace": "PadeeSpace | Coast Research Technology",
  "/talent/omojuwa-emmanuel-oluwagbenga":"Omojuwa Emmanuel Oluwagbenga | CRT Talent",
  "/projects/boardflow":"BoardFlow | Billboard bookings and collections",
  "/projects/stocktrace":"StockTrace | Branch inventory analysis",
  "/projects/dailyclose": "DailyClose | Coast Research Technology",
  "/projects/servicexpress": "ServiceXpress | Coast Research Technology",
  "/projects/esport-engine": "ESPORT ENGINE | Coast Research Technology",
  "/projects/hairxquisites": "HairXquisites | Coast Research Technology",
  "/projects/ticp": "TICP | Coast Research Technology",
  "/training/software-development": "Software Development | Coast Research Technology",
  "/training/cyber-security": "Cyber Security | Coast Research Technology",
  "/training/data-science-ai": "Data Science & AI | Coast Research Technology",
  "/training/data-analytics": "Data Analytics | Coast Research Technology",
  "/training/database-administration": "Database Administration | Coast Research Technology",
  "/training/mobile-development": "Mobile Application Development | Coast Research Technology",
  "/privacy": "Privacy notice | Coast Research Technology",
  "/terms": "Website terms | Coast Research Technology",
  "/training/terms": "Training terms | Coast Research Technology",
  "/training/payments": "Payments and refunds | Coast Research Technology",
  "/about": "A Systems Engineering Company Built To Develop Capability. | Coast Research Technology",
  "/training": "Learn to Work in Tech. Or Learn to Build Your Own. | Coast Research Technology",
  "/training/pathfinder": "Find your path in technology | Coast Research Technology",
  "/contact": "What would you like to achieve? | Coast Research Technology",
  "/systems-engineering": "Systems engineering for the way your business works. | Coast Research Technology",
  "/systems-engineering/website-development": "Website Development | Coast Research Technology",
  "/systems-engineering/web-application-development": "Web Application Development | Coast Research Technology",
  "/systems-engineering/mobile-app-development": "Mobile App Development | Coast Research Technology",
  "/systems-engineering/ussd-application-development": "USSD Application Development | Coast Research Technology",
  "/systems-engineering/business-systems": "Internal Business Applications | Coast Research Technology",
  "/systems-engineering/enterprise-software-development": "Enterprise Software Development | Coast Research Technology",
  "/systems-engineering/api-development-integration": "API Development & Integration | Coast Research Technology",
  "/systems-engineering/business-automation": "Business Process Automation | Coast Research Technology",
  "/systems-engineering/ai-solutions": "AI-Powered Solutions | Coast Research Technology",
  "/systems-engineering/software-maintenance": "Software Maintenance & Technical Support | Coast Research Technology",
  "/systems-engineering/database-design": "Database Design | Coast Research Technology",
  "/systems-engineering/cloud-infrastructure-deployment": "Cloud Infrastructure & Deployment | Coast Research Technology",
  "/training/it-siwes": "Industrial Training (IT / SIWES) | Coast Research Technology",
  "/training/accelerators/data-analytics": "Data Analytics with Excel & Power BI | Coast Research Technology",
  "/training/accelerators/sql-database-design": "SQL & Database Design | Coast Research Technology",
  "/training/accelerators/software-testing-qa": "Software Testing & Quality Assurance | Coast Research Technology",
  "/videos/crt-classroom": "Inside CRT’s classroom in Ibadan | Coast Research Technology",
  "/videos/asancha": "Asancha’s UK property search homepage | Coast Research Technology",
  "/videos/techedu-solution": "Education and career opportunities on TechEdu Solution | Coast Research Technology",
  "/videos/noornest-cleaning": "Noornest Cleaning’s service and booking homepage | Coast Research Technology",
  "/videos/padeespace": "PadeeSpace’s student community homepage | Coast Research Technology",
  "/talent/agboola-afeez": "Agboola Afeez | CRT Talent",
  "/talent/martins-olumide-adeyeni": "Martins Olumide Adeyeni | CRT Talent",
  "/talent/ibrahim-al-amin-akanji": "Ibrahim Al-amin Akanji | CRT Talent",
  "/register": "Choose your account type | Coast Research Technology",
  "/login": "Welcome back! | Coast Research Technology",
  "/forgot-password": "Password recovery | Coast Research Technology",
  "/training/courses": "Technology courses | Coast Research Technology",
  "/training/admission": "Training admissions | Coast Research Technology",
  "/jobs": "Jobs | Coast Research Technology",
  "/profile": "My profile | Coast Research Technology",
  "/bookmarks": "Bookmarks | Coast Research Technology",
  "/dashboard": "Dashboard | Coast Research Technology",
  "/dashboard/users": "Users | Coast Research Technology",
  "/dashboard/newsletters": "Newsletters | Coast Research Technology",
  "/dashboard/posts": "Posts | Coast Research Technology",
  "/dashboard/comments": "Comments | Coast Research Technology",
  "/dashboard/settings": "Settings | Coast Research Technology",
  "/dashboard/talent-profile": "My talent profile | Coast Research Technology",
  "/public/certificates": "Certificates | Coast Research Technology",
  "/public/staffs": "Staff | Coast Research Technology",
  "/public/students": "Students | Coast Research Technology",
  "/talent/adeleke-segun-michael": "Adeleke Segun Michael | CRT Talent",
  "/projects/circleup": "CircleUp | CRT Student Projects",
  "/projects/frontend-resilience-lab": "Frontend Resilience Lab | CRT Student Projects",
  "/projects/computer-care-system": "Computer Care System | CRT Student Projects",
  "/talent/bashorun-bimbola-rasheed": "Bashorun Bimbola Rasheed | CRT Talent",
  "/projects/responsive-web-application-development": "Responsive Web Application Development | CRT Student Projects",
  "/public/alumni": "Alumni | Coast Research Technology"
};

export function socialPreview(path:string) {
  const key=new URL(path,"https://coastresearchtechnology.com").pathname.replace(/\/+$/,"")||"/";
  const section="/"+key.split("/")[1];
  const route=labels[key]?key:labels[section]?section:"/";
  const name=route==="/talent/ibrahim-al-amin-akanji"?"talent-ibrahim-al-amin-akanji-updated":route==="/"?"home":route.slice(1).replace(/\//g,"-");
  return {
    url:shareImage("/media/social/v2/"+name+".jpg"),
    width:1200, height:630, type:"image/jpeg", alt:labels[route]
  };
}

// Section cards never embed account data, profile IDs or private document contents.
export function sectionPreview(path:string) {
  const images=[socialPreview(path)];
  const title=labels[path];
  return {
    openGraph:{title,images},
    twitter:{card:"summary_large_image" as const,title,images}
  };
}
