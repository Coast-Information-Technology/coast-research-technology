import { departmentForms } from "./enquiry-routing";

// Resolve only known form names. Never accept a recipient from the submitted fields.
const routes = new Map<string,string>([
  [departmentForms.academy, "academy@coastresearchtechnology.com"],
  [departmentForms.pm, "pm@coastresearchtechnology.com"],
  [departmentForms.talent, "talent@coastresearchtechnology.com"],
  [departmentForms.hello, "hello@coastresearchtechnology.com"]
]);

export function recipientForForm(formName:string):string|undefined {
  return routes.get(formName);
}
