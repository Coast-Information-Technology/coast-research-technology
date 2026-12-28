// One Netlify form per department. Appointment routing remains unassigned.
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
