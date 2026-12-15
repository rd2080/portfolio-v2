// Your details. Lines marked DRAFT were written from your resume and need your check.
export const profile = {
  name: "Rajeev Daga",
  // Broad on purpose: this line should not narrow the visitor to one role.
  role: "Enterprise planning · Data · AI",
  // DRAFT: positioning line.
  intro:
    "I turn planning and data problems into systems people use: enterprise planning models, data pipelines and AI tools.",
  // DRAFT: personality paragraph. Rewrite in your own words.
  about:
    "I like messy problems: a planning model nobody trusts, or a dataset with three versions of the truth. I would rather fix the system behind them than patch the output. I lead and mentor because I learn fastest when I have to explain something. Outside work I am usually building a small tool to test an idea.",
  // Professional summary, shown as its own paragraph under About.
  summary:
    "I work between finance planning and data. At AB InBev I build and standardise enterprise Anaplan models that finance teams plan with. At Angel One I built data pipelines and CRM analytics. Now I build AI tools on top of that work.",
  education: "B.Tech in Computer Science and Engineering, SRM Institute of Science and Technology, 2026",
  skills: {
    "AI & LLM engineering": ["Prompt engineering", "Context engineering", "Agentic workflows"],
    "Data & engineering": ["Python", "SQL", "ETL pipelines", "Power BI"],
    "Planning & finance": ["Anaplan model building", "FP&A cycles"],
    "Business & delivery": ["Stakeholder management", "Solution design"],
  } as Record<string, string[]>,
  email: "dagarajeev2003@gmail.com",
  phone: "+91 9082124519",
  github: "https://github.com/rd2080",
  resumeHref: "/resume.pdf",
};
