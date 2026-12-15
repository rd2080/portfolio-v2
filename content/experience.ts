// Each job has its own page. The home page shows the role and a short summary.
// DRAFT text is marked. The learnings are written from the resume's bullets and need your check.

export type Stat = { value: string; label: string; detail: string };
export type Step = { title: string; body: string };

export type Experience = {
  slug: string;
  company: string;
  role: string;
  location: string;
  period: string;
  /** One headline result, shown on the home page. */
  headline: string;
  summary: string;
  tags: string[];
  details: {
    impact: Stat[];
    process: Step[];
    learnings: string[];
    milestones: string[];
  };
};

export const experiences: Experience[] = [
  {
    slug: "ab-inbev",
    company: "AB InBev",
    role: "Anaplan Model Developer Apprentice",
    location: "Bengaluru, Karnataka",
    period: "Jan 2026 – Jul 2026",
    headline: "18% less storage on a planning model",
    summary:
      "Built and standardised enterprise planning models for finance, commercial reporting and supply chain teams.",
    tags: ["Anaplan", "FP&A", "Enterprise planning", "Model governance"],
    details: {
      impact: [
        {
          value: "18%",
          label: "Less storage",
          detail:
            "Optimised the GHQ Marketing commercial reporting model, reducing storage while adding reporting across market share, shelf share, brand performance and financial KPIs.",
        },
        {
          value: "75+",
          label: "Pages standardised",
          detail: "Standardised Anaplan New UX pages, improving usability, consistency and governance across enterprise planning applications.",
        },
        {
          value: "5+",
          label: "Enterprise models supported",
          detail: "Across commercial reporting, supply chain, financial planning and resource planning.",
        },
      ],
      process: [
        {
          title: "Work with finance",
          body: "Partnered with finance stakeholders on FP&A cycles for the South America Zone: Budget, the 1-year plan (1YP) and the monthly cycle.",
        },
        {
          title: "Translate requirements",
          body: "Turned business requirements into Anaplan model logic, so the model reflects how the business plans.",
        },
        {
          title: "Optimise",
          body: "Reworked the GHQ commercial reporting model to reduce storage and extend what it reports on.",
        },
        {
          title: "Standardise",
          body: "Standardised the UX pages across enterprise applications, so every team works in the same way.",
        },
        {
          title: "Support",
          body: "Kept five or more enterprise models working across reporting, supply chain, finance and resource planning.",
        },
      ],
      // DRAFT: confirm or replace with your own learnings.
      learnings: [
        "Start from the business question, then design the model logic.",
        "Standardise first, then govern: consistent pages cut support work for everyone.",
        "Stay close to stakeholders through each planning cycle (Budget, 1YP and monthly).",
      ],
      milestones: [
        "AB InBev Culture Award nomination for supporting three business-critical models.",
      ],
    },
  },
  {
    slug: "angel-one",
    company: "Angel One",
    role: "Data Scientist Intern",
    location: "Mumbai, Maharashtra",
    period: "Jun 2025 – Jan 2026",
    headline: "17% → 34% CRM tagging accuracy",
    summary: "Improved customer data quality and built the pipelines that keep dashboards current.",
    tags: ["Python", "ETL pipelines", "CRM analytics", "Generative AI"],
    details: {
      impact: [
        {
          value: "17% → 34%",
          label: "CRM tagging accuracy",
          detail: "Improved CRM product tagging accuracy, enhancing customer segmentation and targeting.",
        },
        {
          value: "Automated",
          label: "Dashboard refresh",
          detail: "Designed automated ETL pipelines for the Anifty Dashboard refresh workflows, reducing manual effort.",
        },
      ],
      process: [
        {
          title: "Understand usage",
          body: "Analysed user engagement metrics to see where the data mattered most.",
        },
        {
          title: "Improve the data",
          body: "Raised CRM product tagging accuracy from 17% to 34%, which made segmentation and targeting more effective.",
        },
        {
          title: "Automate delivery",
          body: "Designed ETL pipelines to refresh the Anifty Dashboard, so the team stopped refreshing it by hand.",
        },
        {
          title: "Apply AI",
          body: "Contributed to AI-driven news summarisation initiatives that supported product and business decisions.",
        },
      ],
      // DRAFT: confirm or replace with your own learnings.
      learnings: [
        "Data quality sets the ceiling for segmentation and targeting.",
        "Automate the refresh before building more dashboards.",
        "Measure engagement first, then decide what AI should do.",
      ],
      milestones: [],
    },
  },
];
