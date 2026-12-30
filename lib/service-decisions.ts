// lib/service-decisions.ts
// Illustrative scope questions and acceptance checks, subject to the agreed project brief.
export const decisions: Record<string, [string, string, string]> = {
  "website-development": [
    "Which pages can your team maintain after launch?",
    "Content volume, design, languages, editing access and links to other services.",
    "A visitor can find the right service on a phone and the enquiry reaches the correct team.",
  ],
  "web-application-development": [
    "Who can view, change and approve each record?",
    "User roles, screens, reports, data migration and external connections.",
    "A user completes a request, an authorised colleague reviews it and both can see the result.",
  ],
  "mobile-app-development": [
    "What should work when the phone loses connectivity?",
    "Supported devices, offline behaviour, existing APIs, notifications and release requirements.",
    "A user can recover from an interrupted action without creating a duplicate record.",
  ],
  "ussd-application-development": [
    "What happens when a customer runs out of session time?",
    "Menu length, operator approvals, provider integration and transaction rules.",
    "A test session ends early and a returning customer can check whether the request went through.",
  ],
  "business-systems": [
    "Where do approvals stall and who can resolve an exception?",
    "Departments, approval rules, existing records, reporting and staff onboarding.",
    "Follow one request across teams and confirm that its owner, status and history stay visible.",
  ],
  "enterprise-software-development": [
    "Which decisions belong to branches and which belong to head office?",
    "Sites, shared data, integrations, rollout stages and continuity requirements.",
    "A branch sees its own records while head office can reconcile totals across branches.",
  ],
  "api-development-integration": [
    "Which system holds the authoritative record when two providers disagree?",
    "Number of providers, documentation quality, data mapping and recovery rules.",
    "A repeated notification is recognised and the same transaction is only recorded once.",
  ],
  "business-automation": [
    "Which exceptions still need a person to decide?",
    "Workflow variations, integrations, approval thresholds and exception handling.",
    "A routine request completes automatically while an exception reaches the correct reviewer.",
  ],
  "ai-solutions": [
    "What would a wrong answer cost and when must a person review it?",
    "Data preparation, model selection, usage volume, evaluation and oversight.",
    "Compare results against agreed examples and route uncertain cases to a human reviewer.",
  ],
  "software-maintenance": [
    "When did the issue start and how can we reproduce it safely?",
    "System condition, documentation, dependencies, migration risks and support coverage.",
    "Repeat the original failure scenario after the repair and check related workflows for regressions.",
  ],
  "database-design": [
    "Which records must agree and how quickly would you need them restored?",
    "Data volume, quality, migration, query load and recovery requirements.",
    "Reconcile totals after a trial migration and verify that sample records can be recovered.",
  ],
  "cloud-infrastructure-deployment": [
    "How much downtime can the business tolerate?",
    "Usage patterns, environments, monitoring, recovery targets and hosting charges.",
    "Rehearse a release in a test environment and demonstrate how to restore the previous version.",
  ],
};
