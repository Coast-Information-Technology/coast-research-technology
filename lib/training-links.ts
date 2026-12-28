export const diplomas=[
  ["software-development","Software Development"],["cyber-security","Cybersecurity"],
  ["data-science-ai","Data Science & AI"],["data-analytics","Data Analytics"],
  ["database-administration","Database Administration"],["mobile-development","Mobile App Development"]
];
export const accelerators=[["frontend-development","Frontend Development"],["backend-development","Backend Development"]];
export const trainingLink=(slug:string)=>"/contact?inquiry=training&program="+encodeURIComponent(slug)+"#start-conversation";
