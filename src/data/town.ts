/* ==================== The town's buildings ====================
   What each landmark says when it's picked, and where the coin stops on
   the road. Copy unchanged from david-isometric.html. */

export type TownKey = "indebted" | "fidel" | "nimo" | "aws" | "smartcash" | "tml";

export interface LandmarkInfo {
  name: string;
  stop: [number, number];
  text: string;
}

export const TOWN: Record<TownKey, LandmarkInfo> = {
  indebted: {
    name: "InDebted",
    stop: [230, 100],
    text: "Debt collection. David has been a backend engineer here since November 2024. He led Promise to Pay and automated the batching behind three million settlement offers.",
  },
  fidel: {
    name: "Fidel API",
    stop: [425, 230],
    text: "Payment card linking. In five years here, David built the reimbursement API, bulk card enrolment for Visa and Mastercard, and an in-house billing system.",
  },
  nimo: {
    name: "Nimo Industries",
    stop: [305, 230],
    text: "Online lending. In 2024 David connected the NextGen broker system, which led to a partnership with Resimac, and introduced TypeScript to the team.",
  },
  aws: {
    name: "AWS",
    stop: [230, 315],
    text: "David has built on AWS in every role since 2017. He holds three certifications: Security Specialty, Developer Associate and Solutions Architect Associate.",
  },
  smartcash: {
    name: "SmartCash",
    stop: [230, 410],
    text: "A cryptocurrency, and where David started in 2017. As a web developer he looked after its card and business websites, worked on its card API, and maintained its open-source libraries.",
  },
  tml: {
    name: "TrackMyLang",
    stop: [365, 230],
    text: "David's own product: a free tracker for language learners, with 40,000+ videos in 35+ languages. Try it at trackmylang.com.",
  },
};
