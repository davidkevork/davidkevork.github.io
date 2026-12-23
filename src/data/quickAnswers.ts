/* ==================== Quick answers ====================
   [question, answer, landmark to highlight] — ported with resume-updated
   facts (no 600+ figure, RMIT only). The last two have no landmark. */

import type { TownKey } from "./town";

export interface QuickAnswer {
  question: string;
  answer: string;
  landmark?: TownKey;
}

export const QUICK: QuickAnswer[] = [
  {
    question: "Where does David work now?",
    answer: "David is a Software Engineer at InDebted in Melbourne. He works on the backend of Collect, its debt collection platform.",
    landmark: "indebted",
  },
  {
    question: "What is Promise to Pay?",
    answer: "It's a feature David led end to end at InDebted. Customers who can't pay today commit to a date and are charged automatically.",
    landmark: "indebted",
  },
  {
    question: "How does he use AI?",
    answer: "He runs Claude Code agents in parallel across several projects while he handles architecture, task breakdown, sequencing and review. He also uses AI for end-to-end testing and daily payment health checks.",
    landmark: "indebted",
  },
  {
    question: "What has he done with payments?",
    answer: "At InDebted he led Promise to Pay and helped deliver SEPA Direct Debit for France. At Fidel API he built card enrolment for Visa and Mastercard, and statement credits for Visa, Mastercard and Amex.",
    landmark: "fidel",
  },
  {
    question: "Where did he work before?",
    answer: "Nimo Industries, an online lending platform, in 2024. Before that he spent five years at Fidel API working on payment cards, and started at SmartCash, a cryptocurrency, in 2017.",
    landmark: "nimo",
  },
  {
    question: "What is his tech stack?",
    answer: "Mainly Go, TypeScript, Node.js, React, PostgreSQL, DynamoDB and Terraform, on AWS serverless. He works with event sourcing and CQRS at InDebted.",
    landmark: "aws",
  },
  {
    question: "How well does he know AWS?",
    answer: "He has used it in every role since 2017 and holds three certifications: Security Specialty, Developer Associate and Solutions Architect Associate.",
    landmark: "aws",
  },
  {
    question: "What is TrackMyLang?",
    answer: "It's David's free tracker for language learners. It adds up immersion, Anki and study hours, with 40,000+ videos in 35+ languages. Try it at trackmylang.com.",
    landmark: "tml",
  },
  {
    question: "What did he study?",
    answer: "Computer Software Engineering at RMIT University.",
  },
  {
    question: "How do I contact him?",
    answer: "Email davidkevork@gmail.com or call +61 421 973 849. You can also message him on LinkedIn.",
  },
];
