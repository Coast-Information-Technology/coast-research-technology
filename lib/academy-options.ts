import { diplomas, accelerators } from "./training-links";

const programmeGroup=(label:string,courses:string[][])=>({
  label,options:courses.map(([slug,name])=>{
    const title=name.replace(" (3-month accelerator)","");
    return {slug,name,title,value:label+" — "+title};
  })
});
export const groups=[
  programmeGroup("Professional programmes (7 months)",diplomas),
  programmeGroup("Accelerator programmes (3 months)",accelerators),
];
export const levels = [
  ["Beginner","I’m just starting"],
  ["Intermediate","I can complete basic tasks independently"],
  ["Advanced","I can work on complex projects"],
  ["Not sure","I’d like help assessing my level"],
];
export const programmeOptions=groups.flatMap(group=>group.options);

export const academicLevels=[
  "100L","200L","300L","400L","500L","600L",
  "ND 1","ND 2","HND 1","HND 2"
];
