/* ==================== Statement lines ====================
   Resume-updated: InDebted loses its 'Event writes' and 'Payment
   Arrangements' entries and gains 'AI-assisted delivery'; SmartCash gains
   'Libraries'. Results with a digit are highlighted by the UI. */

export interface StatementEntry {
  description: string;
  kind: string;
  result: string;
  details: string;
}

export interface StatementAccount {
  name: string;
  about: string;
  period: string;
  entries: StatementEntry[];
}

export const ACCOUNTS: StatementAccount[] = [
  {
    name: "InDebted",
    about: "Debt collection",
    period: "Nov 2024 to now",
    entries: [
      {
        description: "Settlement offers",
        kind: "Automation",
        result: "3,000,000",
        details: "Automated the batching behind three million settlement offers.",
      },
      {
        description: "Promise to Pay",
        kind: "Feature",
        result: "Led end to end",
        details: "Led it end to end. Customers who can't pay today commit to a date and are charged automatically.",
      },
      {
        description: "Campaign targeting",
        kind: "Feature",
        result: "100+ campaigns",
        details: "Built filter-based targeting and led dynamic eligibility. Each is now used by 100+ campaigns.",
      },
      {
        description: "Payment plan tests",
        kind: "Testing",
        result: "60+ scenarios",
        details: "Built local tests that chain Lambdas from account creation to successful debit, using the events each step generates instead of mocks.",
      },
      {
        description: "Overpayment safeguards",
        kind: "Saving",
        result: "Fewer refunds",
        details: "Built safeguards against customer overpayments, reducing refunds and support load.",
      },
      {
        description: "France launch",
        kind: "Launch",
        result: "New market",
        details: "Helped launch France: deployed the EU data lake, and delivered SEPA Direct Debit, compliant notices and two-way RCS messaging.",
      },
      {
        description: "UAE rollout",
        kind: "Launch",
        result: "Platform prepared",
        details: "Prepared the platform for its first Middle East rollout with localisation and compliance updates.",
      },
      {
        description: "US client migration",
        kind: "Platform",
        result: "Clients migrated",
        details: "Moved US clients from a legacy collections platform.",
      },
      {
        description: "Cases and disputes",
        kind: "Automation",
        result: "Automated",
        details: "Automated case management and disputes, and built the case backend for a new customer portal.",
      },
      {
        description: "AI-assisted delivery",
        kind: "Workflow",
        result: "Claude Code",
        details: "Uses Claude Code to parallelize implementation, run end-to-end tests and perform daily payment health checks, while retaining ownership of architecture and code review.",
      },
    ],
  },
  {
    name: "Nimo Industries",
    about: "Online lending",
    period: "Jul 2024 to Nov 2024",
    entries: [
      {
        description: "NextGen broker integration",
        kind: "Integration",
        result: "Resimac partnership",
        details: "Connected the NextGen broker system so external loans flow into Nimo automatically. This streamlined loan applications and led to a partnership with Resimac.",
      },
      {
        description: "Move to TypeScript",
        kind: "Platform",
        result: "Better code quality",
        details: "Introduced TypeScript to the team and encouraged a stronger peer review culture.",
      },
      {
        description: "Penetration test fixes",
        kind: "Security",
        result: "Issues fixed",
        details: "Fixed issues found in penetration testing, improving the security of Nimo's systems.",
      },
      {
        description: "React frontend",
        kind: "Feature",
        result: "Features shipped",
        details: "Built features and fixed issues to improve stability and the user experience.",
      },
    ],
  },
  {
    name: "Fidel API",
    about: "Payment card linking",
    period: "Jun 2019 to May 2024",
    entries: [
      {
        description: "Reimbursement API",
        kind: "Feature",
        result: "Under 72 hours",
        details: "Built the API that lets developers issue statement credits to linked Visa, Mastercard and Amex cards in under 72 hours.",
      },
      {
        description: "Bulk card enrolment",
        kind: "Feature",
        result: "Visa and Mastercard",
        details: "Built the system for enrolling Visa and Mastercard cards in bulk.",
      },
      {
        description: "Offer qualification engine",
        kind: "Platform",
        result: "Now a microservice",
        details: "Moved the engine out of a monolith and into its own microservice, then added automatic reimbursement.",
      },
      {
        description: "Billing system",
        kind: "Feature",
        result: "Flexible pricing",
        details: "Built an in-house billing system that gave the sales and customer teams more flexible pricing.",
      },
      {
        description: "Crypto wallet connections",
        kind: "Feature",
        result: "Added to the SDK",
        details: "Planned and built a way for customers to connect their crypto wallets through the SDK.",
      },
      {
        description: "Release pipeline",
        kind: "Automation",
        result: "Automatic versions",
        details: "Built a CI/CD pipeline that versions repositories automatically.",
      },
      {
        description: "QA tools",
        kind: "Testing",
        result: "Quicker tests",
        details: "Built a Cypress package and stress testing tools for QA, and wrote integration tests across microservices and dashboards.",
      },
      {
        description: "Hiring",
        kind: "Team",
        result: "Interviewer",
        details: "Reviewed candidates' work and took part in hiring interviews.",
      },
    ],
  },
  {
    name: "SmartCash",
    about: "Cryptocurrency",
    period: "Sep 2017 to May 2019",
    entries: [
      {
        description: "Card and business websites",
        kind: "Feature",
        result: "Built and maintained",
        details: "Developed and looked after the card and business websites.",
      },
      {
        description: "Card API",
        kind: "Feature",
        result: "Features and tests",
        details: "Added features to the card API and maintained its unit tests.",
      },
      {
        description: "Libraries",
        kind: "Open source",
        result: "Maintained",
        details: "Created and maintained libraries, including smartcashjs-lib, smartcashj, paperwallet and brainwallet.",
      },
    ],
  },
  {
    name: "Personal",
    about: "Own product and certifications",
    period: "Oct 2024 to now",
    entries: [
      {
        description: "TrackMyLang",
        kind: "Product",
        result: "40,000+ videos",
        details: "A free, local-first tracker for language learners, launched in 2026, with videos in 35+ languages. Try it at trackmylang.com.",
      },
      {
        description: "AWS Developer, Associate",
        kind: "Certification",
        result: "May 2025",
        details: "Valid to May 2028.",
      },
      {
        description: "AWS Security, Specialty",
        kind: "Certification",
        result: "Jan 2025",
        details: "Valid to January 2028.",
      },
      {
        description: "AWS Solutions Architect, Associate",
        kind: "Certification",
        result: "Oct 2024",
        details: "Valid to October 2027.",
      },
    ],
  },
];
