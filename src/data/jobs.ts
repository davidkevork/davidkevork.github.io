/* ==================== Experience ====================
   Content per the latest resume: InDebted rewritten, SmartCash gains its
   open-source libraries bullet, Nimo and Fidel unchanged. The dropped
   claims (600+ commitments, 3–4.7x event-write savings, Payment
   Arrangements) appear nowhere. */

export interface Job {
  name: string;
  color: "blue" | "teal" | "coral" | "sun";
  text: "on-dark" | "on-light";
  role: string;
  period: string;
  from: string;
  to?: string;
  blurb: string;
  bullets: string[];
  tools: string;
}

export const JOBS: Job[] = [
  {
    name: "InDebted",
    color: "blue",
    text: "on-dark",
    role: "Software Engineer",
    period: "Nov 2024 to now",
    from: "2024-11",
    blurb: "Backend engineer on Collect, covering how customers pay, how settlement offers reach them, and how new clients and markets come on board.",
    bullets: [
      "Led Promise to Pay end to end. Customers who can't pay today commit to a date and are charged automatically.",
      "Automated the batching behind three million settlement offers.",
      "Built local integration tests for 60+ payment plan scenarios, chaining flows from account creation to successful debit using the events each Lambda emits instead of mocks.",
      "Built filter-based campaign targeting and led the delivery of dynamic eligibility rules. Each is used by more than 100 campaigns.",
      "Helped launch Collect in France: deployed the EU data lake and delivered SEPA Direct Debit, compliance notices and two-way RCS messaging.",
      "Migrated U.S. clients from a legacy collections platform and prepared the UAE rollout with localisation and compliance updates.",
      "Built safeguards against customer overpayments, reducing refunds and support workload.",
      "Built the case management backend for a new customer portal and automated case and dispute workflows.",
      "Uses Claude Code to parallelize implementation, run end-to-end tests and perform daily payment health checks, while retaining ownership of architecture and code review.",
    ],
    tools: "Go, PostgreSQL, DynamoDB, React, TypeScript, Terraform, Lambda, SNS, SQS, RDS and event sourcing, using CQRS",
  },
  {
    name: "Nimo Industries",
    color: "teal",
    text: "on-dark",
    role: "Software Engineer",
    period: "Jul 2024 to Nov 2024",
    from: "2024-07",
    to: "2024-11",
    blurb: "Online lending for banks, lenders and brokers.",
    bullets: [
      "Connected the NextGen broker system so external loans flow into Nimo automatically. This led to a partnership with Resimac.",
      "Introduced TypeScript to the team and encouraged stronger peer review.",
      "Fixed issues found in penetration testing.",
      "Built features and fixed bugs in the React frontend.",
    ],
    tools: "TypeScript, Node.js, React, Lambda, DynamoDB, RDS and WAF",
  },
  {
    name: "Fidel API",
    color: "coral",
    text: "on-light",
    role: "Software Engineer",
    period: "Jun 2019 to May 2024",
    from: "2019-06",
    to: "2024-05",
    blurb: "An API for linking payment cards to apps.",
    bullets: [
      "Built the reimbursement API, which lets developers issue statement credits to linked Visa, Mastercard and Amex cards in under 72 hours.",
      "Built bulk card enrolment for Visa and Mastercard.",
      "Moved the offer qualification engine from a monolith to a microservice, then added automatic reimbursement.",
      "Built an in-house billing system that gave the sales and customer teams more flexible pricing.",
      "Planned and built crypto wallet connections in the SDK.",
      "Built a CI/CD pipeline that versions repositories automatically.",
      "Built a Cypress package and stress testing tools for QA, and wrote integration tests across microservices and dashboards.",
      "Reviewed candidates' work and took part in hiring interviews.",
    ],
    tools: "TypeScript, JavaScript, Node.js, React, Lambda, DynamoDB, RDS, SQS, EventBridge, S3, CloudWatch, CloudFormation and Terraform",
  },
  {
    name: "SmartCash",
    color: "sun",
    text: "on-light",
    role: "Web Developer",
    period: "Sep 2017 to May 2019",
    from: "2017-09",
    to: "2019-05",
    blurb: "A cryptocurrency, with its own payment card.",
    bullets: [
      "Built and maintained the card and business websites.",
      "Added features to the card API and maintained its unit tests.",
      "Created and maintained libraries, including smartcashjs-lib, smartcashj, paperwallet and brainwallet.",
    ],
    tools: "TypeScript, JavaScript, Node.js, React, Jest, Lambda and DynamoDB",
  },
];
