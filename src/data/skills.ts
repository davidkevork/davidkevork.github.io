/* ==================== Skills and credentials ==================== */

export interface SkillRow {
  label: string;
  items: string;
}

export interface Credential {
  title: string;
  note: string;
}

export const SKILL_ROWS: SkillRow[] = [
  { label: "Languages", items: "Go, TypeScript and JavaScript" },
  { label: "Applications", items: "Node.js, React, REST APIs, microservices, event sourcing and CQRS" },
  { label: "AWS", items: "Lambda, DynamoDB, RDS, SQS, SNS, EventBridge, S3, CloudWatch, CloudFormation and WAF" },
  { label: "Data and delivery", items: "PostgreSQL, Terraform and CI/CD" },
  { label: "Testing", items: "Jest, Cypress, integration tests, flow tests and stress tests" },
];

export const CERTIFICATIONS: Credential[] = [
  { title: "Security, Specialty", note: "Valid to January 2028" },
  { title: "Developer, Associate", note: "Valid to May 2028" },
  { title: "Solutions Architect, Associate", note: "Valid to October 2027" },
];

export const EDUCATION: Credential[] = [
  { title: "Bachelor's degree, Computer Software Engineering", note: "RMIT University, 2019 to 2022" },
];
