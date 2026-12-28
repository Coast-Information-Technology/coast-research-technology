export const availability = ["Available","Open to employment","Open to projects","Unavailable"] as const;
export const arrangements = ["Remote","Hybrid","On-site"] as const;

export type Contribution = {
  projectCode?:string;
  title:string;
  problem:string;
  contribution:string;
  outcome:string;
  evidenceUrl?:string;
  permission:boolean;
};

export type ProfileInput = {
  displayName:string;
  headline:string;
  bio:string;
  photoAssetCode?:string;
  skills:string[];
  preferredRoles:string[];
  portfolioUrl?:string;
  githubUrl?:string;
  linkedInUrl?:string;
  projects:Contribution[];
  certificateCodes:string[];
  availability:typeof availability[number];
  workModes:(typeof arrangements[number])[];
  availableFrom?:string;
  publicationConsent:boolean;
  photoConsent:boolean;
  introductionConsent:boolean;
};

export type Visibility="private"|"pending_review"|"approved_public"|"hidden"|"suspended";
export type OwnProfile={talentCode:string;revision:number;visibilityStatus:Visibility;input:ProfileInput};
