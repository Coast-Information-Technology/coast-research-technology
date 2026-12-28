// Server-side source. Replace this loader with the management API once available.
// Values are whole naira. Null requires an assessment. Never take a price from a URL.
export type Prices=Record<string,number|null>;
const local:Prices={
  "website-development": 200000,
  "web-application-development": 2000000,
  "mobile-app-development": 2000000,
  "business-systems": 2000000,
  "enterprise-software-development": 5000000,
  "api-development-integration": 2000000,
  "business-automation": 3000000,
  "ai-solutions": 3000000,
  "software-maintenance": null,
  "ussd-application-development": null,
  "database-design": null,
  "cloud-infrastructure-deployment": null
};
export async function getServicePrices():Promise<Prices>{return {...local};}
