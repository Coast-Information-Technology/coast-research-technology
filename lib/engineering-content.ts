export const guides:Record<string,{heading:string;scenario:string;steps:string[];faq:string;answer:string;related:string}>={
  "website-development": {
    "heading": "Turn a search into an enquiry",
    "scenario": "A logistics company serves three regions. A visitor needs to know whether the company covers a particular route before asking for a price.",
    "steps": [
      "Find a service|Organise services and locations around the questions customers ask most often.",
      "Check the details|Show service areas, requirements and relevant work on pages that read well on a phone.",
      "Request a quote|Carry the chosen service into a short enquiry and direct it to the right team."
    ],
    "faq": "Do I need a website or a web application?",
    "answer": "A website works well for information and enquiries. If customers need to sign in, track orders or manage records, consider a web application.",
    "related": "web-application-development"
  },
  "web-application-development": {
    "heading": "Give customers a clear next step",
    "scenario": "A training provider runs several classes. Learners need to book a place, choose a payment plan and return to check their timetable.",
    "steps": [
      "Book a place|Show open sessions and check capacity before confirming a booking.",
      "Manage payments|Let customers choose an agreed plan and view their payment history.",
      "Run the class|Let instructors mark attendance from a class list while keeping payment records private."
    ],
    "faq": "Can we launch one part first?",
    "answer": "Yes. We can map the complete journey, agree on a first release such as registration and booking, and add other features in stages.",
    "related": "api-development-integration"
  },
  "mobile-app-development": {
    "heading": "Keep field teams working between visits",
    "scenario": "A field officer moves between sites with patchy coverage. The office needs a reliable account of each visit without asking the officer to retype notes.",
    "steps": [
      "Plan the visit|Show assigned work, directions and the information needed at each stop.",
      "Capture the result|Protect saved notes and photos on the device. Let officers unlock the app once to resume a visit without losing work.",
      "Update the office|Send outstanding records when service returns and flag conflicting changes for review."
    ],
    "faq": "Do we need both Android and iOS at launch?",
    "answer": "That depends on the people and devices you need to reach. For a managed team using Android phones, one platform may cover the first release.",
    "related": "web-application-development"
  },
  "business-systems": {
    "heading": "Know what changed and who needs to act",
    "scenario": "A distributor tracks stock in separate spreadsheets. When one warehouse sends goods to another, staff need to see what left, what arrived and what needs investigation.",
    "steps": [
      "Record movements|Capture transfers, receipts and adjustments against the correct location.",
      "Review differences|Route mismatches to a supervisor with the stock history and supporting notes.",
      "Decide what to reorder|Compare stock levels and sales trends so managers can plan purchases."
    ],
    "faq": "Can we keep our internal processes private?",
    "answer": "Yes. We can discuss the problem first and agree on access before reviewing any records. We use approved descriptions or illustrative examples for public work.",
    "related": "enterprise-software-development"
  },
  "enterprise-software-development": {
    "heading": "Coordinate work across branches",
    "scenario": "A growing organisation has separate purchasing systems at each branch. Finance needs a consolidated view while local managers still need authority over routine orders.",
    "steps": [
      "Agree on shared records|Define common supplier, branch and purchase records and decide which system owns each one.",
      "Set responsibilities|Apply approval limits, separate staff duties and retain a history of decisions.",
      "Roll out in stages|Pilot at one branch, compare reports with the previous system and plan migration for the rest."
    ],
    "faq": "How does this differ from an internal business application?",
    "answer": "Internal describes who uses the software. Enterprise describes the scale and coordination involved. An application used only by staff can also be an enterprise system.",
    "related": "business-systems"
  },
  "api-development-integration": {
    "heading": "Keep payment records in step",
    "scenario": "A customer pays for a subscription, but the confirmation arrives late. The platform needs to establish what happened before updating access.",
    "steps": [
      "Link the request|Give each payment a reference shared by the order and the payment provider.",
      "Confirm the outcome|Check responses and handle repeated notifications without applying the payment twice.",
      "Resolve exceptions|Compare transactions with provider records and send unresolved cases to staff for review."
    ],
    "faq": "Can you connect software we already use?",
    "answer": "We first review the provider’s supported interfaces, access requirements and limits. We then agree on what can be exchanged and how failures should be handled.",
    "related": "business-automation"
  },
  "business-automation": {
    "heading": "Spend less time matching records",
    "scenario": "A finance team compares incoming payments against expected repayments each day. Most entries follow clear rules, but some need investigation.",
    "steps": [
      "Collect the records|Bring the relevant payment and account information together on a schedule.",
      "Apply agreed rules|Match references and amounts, flag duplicates and separate uncertain entries.",
      "Review exceptions|Give staff a short list of differences and produce a report of completed and outstanding work."
    ],
    "faq": "Does automation require artificial intelligence?",
    "answer": "No. Clear rules can handle many bookings, notifications and reconciliations. AI can help where the task involves interpreting text or assessing less structured information.",
    "related": "ai-solutions"
  },
  "ai-solutions": {
    "heading": "Make recommendations easier to review",
    "scenario": "An investor wants to find properties that suit a budget and location. A useful shortlist should explain the match and identify details that still need checking.",
    "steps": [
      "Collect preferences|Separate firm requirements from preferences and identify missing information.",
      "Suggest matches|Compare listings with the brief and show why each property may be relevant.",
      "Review the evidence|Show the underlying property details and flag claims that need independent verification."
    ],
    "faq": "How do you assess whether an AI feature is useful?",
    "answer": "We agree on representative examples, compare the results with human judgement and decide which errors should trigger a review before release.",
    "related": "business-automation"
  },
  "software-maintenance": {
    "heading": "Keep a live service running through change",
    "scenario": "A provider changes how it returns payment updates. Your team needs to know which transactions were affected and whether the new response is being handled correctly.",
    "steps": [
      "Assess the impact|Review the symptoms, affected operations and recent changes with your team.",
      "Repair and test|Update the integration and test normal, delayed and failed responses before release.",
      "Follow through|Monitor the release, check affected records and document what support staff should look for."
    ],
    "faq": "Can CRT support an application built by another team?",
    "answer": "We can assess the application, documentation, ownership and access arrangements before agreeing on a repair or ongoing support plan.",
    "related": "api-development-integration"
  },
  "database-design": {
    "heading": "Connect each payment to the right order",
    "scenario": "A distributor records orders and payments in separate spreadsheets. When a customer pays in instalments, staff need to know which orders still have an outstanding balance.",
    "steps": [
      "Identify each record|Give each customer, order and payment a distinct reference. Let staff check balances without exposing bank details.",
      "Connect the records|Allow several payments against one order and check for duplicate entries.",
      "Test the reports|Compare the calculated balances with known examples, including refunds and partial payments."
    ],
    "faq": "Can we keep the information in our spreadsheets?",
    "answer": "Yes. We review the columns, agree on how to handle duplicates and check totals after a trial import before moving the records.",
    "related": "business-systems"
  },
  "cloud-infrastructure-deployment": {
    "heading": "Release an update without losing the previous version",
    "scenario": "A retailer wants to update its ordering system while customers continue shopping. The team needs a way to detect failed orders and return to a working version.",
    "steps": [
      "Prepare the environment|Set up hosting, permissions, backups and a separate space to test changes.",
      "Check the release|Test the ordering process and confirm that the team can restore the previous version.",
      "Monitor the launch|Track failed orders and response times, alert support and reverse the update if necessary."
    ],
    "faq": "Can you work with our current hosting provider?",
    "answer": "We can assess your existing setup and recommend what to keep or change. We discuss recurring hosting costs separately from the work required to deploy the application.",
    "related": "software-maintenance"
  },
  "ussd-application-development": {
    "heading": "Check an application from a basic phone",
    "scenario": "A customer wants to know whether a request has been approved. They can check it through a short phone menu without visiting a branch or installing an app.",
    "steps": [
      "Dial the code|The customer dials your service code and chooses “Check application” from the menu.",
      "Confirm identity|The system verifies the customer before retrieving the relevant record.",
      "Show the result|The customer sees the current status and what to do next. If the session expires, they can dial again to check the same request."
    ],
    "faq": "Do I need a USSD code before speaking to CRT?",
    "answer": "No. We can plan the menu and review provider options with you. The provider confirms code availability, network coverage, approval requirements and usage fees.",
    "related": "api-development-integration"
  }
};
