// One Netlify form per department. Appointments go to the general office.
export const departmentForms = {
  academy: "crt-training",
  pm: "crt-projects",
  talent: "crt-talent",
  hello: "crt-general",
  appointments: "crt-appointments",
} as const;

export const inbox:Record<string,string>={
  training:departmentForms.academy, siwes:departmentForms.academy,
  engineering:departmentForms.pm,
  talent:departmentForms.talent, introduction:departmentForms.talent,
  verification:departmentForms.hello, partnership:departmentForms.hello,
  general:departmentForms.hello, appointment:departmentForms.appointments
};

/** Talent and training share the Academy mailbox but retain separate form records. */
export function contactEmail(topic:string){
  const local:Record<string,string>={"crt-training":"academy","crt-projects":"pm","crt-talent":"academy","crt-general":"hello","crt-appointments":"hello"};
  return (local[inbox[topic]]||"hello")+"@coastresearchtechnology.com";
}
