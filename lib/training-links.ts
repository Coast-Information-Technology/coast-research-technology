export const diplomas=[
  ["software-development","Software Development"],["cyber-security","Cybersecurity"],
  ["data-science-ai","Data Science & AI"],["data-analytics","Data Analytics"],
  ["database-administration","Database Administration"],["mobile-development","Mobile App Development"]
];
export const acceleratorList = [
  {
    "slug": "data-analytics",
    "title": "Data Analytics with Excel & Power BI",
    "summary": "Turn sales records into a dashboard and explain what changed, where it happened and why it matters."
  },
  {
    "slug": "sql-database-design",
    "title": "SQL & Database Design",
    "summary": "Design a database that keeps orders, payments and stock records consistent as a business grows."
  },
  {
    "slug": "software-testing-qa",
    "title": "Software Testing & Quality Assurance",
    "summary": "Test a working application, document faults clearly and verify that fixes solve the original problem."
  }
];
export const accelerators=[["frontend-development","Frontend Development"],["backend-development","Backend Development"],...acceleratorList.map(({slug,title})=>["accelerators/"+slug,title+" (3-month accelerator)"])];
export const trainingLink=(slug:string)=>"/contact?inquiry=training&program="+encodeURIComponent(slug)+"#start-conversation";
