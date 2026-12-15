// Each role: one headline result, a short summary, and highlights that never repeat the headline's numbers.
// Source: the Anaplan and AI resumes. Edit wording here; the timeline reads from this file.

export type Experience = {
  slug: string;
  company: string;
  role: string;
  location: string;
  period: string;
  /** The lead result. Its numbers are not repeated in the highlights. */
  headline: string;
  summary: string;
  highlights: string[];
};

export const experiences: Experience[] = [
  {
    slug: "ab-inbev",
    company: "AB InBev",
    role: "Anaplan Model Developer Apprentice",
    location: "Bengaluru, Karnataka",
    period: "Jan 2026 – Jul 2026",
    headline: "Cut storage by 18% on the GHQ Marketing commercial reporting model.",
    summary:
      "I design and support the Anaplan models that finance, supply chain and resource planning teams work in every cycle.",
    highlights: [
      "Designed the Global Supply Chain Finance Data Hub from scratch, structuring its modules, lists, line items and import actions around business requirements.",
      "Own five or more enterprise Anaplan applications across three regions, resolving defects and correcting data discrepancies with regional stakeholders.",
      "Supported the Budget, One-Year Plan and Monthly Cycle FP&A processes for the South America Zone by building the model logic.",
      "Standardised more than 75 Anaplan New UX pages, including saved views, boards, worksheets and export actions, for usability and governance.",
      "Received the 2026 AB InBev Culture Award for supporting business-critical planning models.",
    ],
  },
  {
    slug: "angel-one",
    company: "Angel One",
    role: "Data Scientist Intern",
    location: "Mumbai, Maharashtra",
    period: "Jun 2025 – Jan 2026",
    headline: "Doubled CRM event-tagging coverage from 17% to 34%.",
    summary:
      "I improved the data behind customer segmentation and targeting, and built the pipelines that keep the CRM dashboard current.",
    highlights: [
      "Made 5 billion event records usable for customer segmentation and targeting.",
      "Cut the CRM dashboard refresh time by 25%, from 11h 24m to 8h 32m, by optimising the PySpark and SQL ETL pipeline on Databricks.",
      "Added data quality validation to clickstream ingestion, including a screen-time cap, so bad data stopped before it reached the dashboard.",
    ],
  },
];
