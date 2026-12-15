// Add a project by appending an object. Options show every entry here.
// `details` is optional. Projects with details get a "Know more" page.

export type ProjectDetails = {
  problem: string;
  process: { title: string; body: string }[];
  uniquePoints: string[];
  advantages: string[];
};

export type Project = {
  name: string;
  slug: string;
  /** One short line for the home page. */
  tagline?: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  details?: ProjectDetails;
};

export const projects: Project[] = [
  {
    name: "Bulking App",
    slug: "bulking-app",
    tagline: "A tracker built for gaining weight, not cutting it.",
    summary:
      "An end-to-end nutrition and fitness platform: adaptive calorie targets, structured workout progression, and a RAG assistant that answers from cited sources.",
    stack: ["Next.js", "FastAPI", "LangChain", "Supabase", "pgvector", "Vercel"],
    liveUrl: "https://bulking-app-five.vercel.app/login",
    githubUrl: undefined, // TODO: add the repo URL
    details: {
      problem:
        "Most calorie apps are built for cutting: you get a limit and you try to stay under it. Bulking flips that. The target has to go up as training gets harder, and every number should feel like a goal to reach, not a ceiling. Logging also has to survive a weak connection, because most people log a meal in a gym or a kitchen, not at a desk.",
      process: [
        {
          title: "Plan before code",
          body: "A written plan set the product rules first: calories are the headline number, every number is a target to reach rather than a limit, and the app must work well on a phone.",
        },
        {
          title: "Calorie and macro target",
          body: "A calculator sets the daily target. Each change is saved as a dated version with its reason, so past days never change when the target does.",
        },
        {
          title: "Food logging",
          body: "Foods are logged by name and grams, with saved meals, recent foods and a way to add a missing food. Each entry keeps the values it was logged with.",
        },
        {
          title: "Workout coach and skill paths",
          body: "Six movement slots run on step-by-step ladders. A placement test sets the starting step, and logged results move the user up or down.",
        },
        {
          title: "Reminders and checks",
          body: "A scheduled job sends workout and low-calorie reminders. Unit tests cover the calculator, and each feature was checked on a phone-sized screen.",
        },
      ],
      uniquePoints: [
        "Calorie-first design: the target is shown as something to reach, with the calories still needed made clear.",
        "Targets grow in weeks with more training, and every change says why.",
        "Calisthenics skill paths: 15 goals, each with stages that unlock in order.",
        "A coach that eases the first session back after a break of a week or more.",
        "Food logs keep the values they were logged with, so editing a food never rewrites history.",
        "The nutrition assistant uses hybrid BM25 and vector retrieval with reranking, so every answer is grounded in cited sources.",
      ],
      advantages: [
        "Food tracking, workouts and progress in one app, so the numbers connect.",
        "Keeps logging working on a weak connection: foods and the day's log are cached.",
        "Installable on a phone like an app, with a dark, low-glare layout.",
        "Exercise images come from openly licensed sources.",
      ],
    },
  },
  {
    name: "Personal Development Assistant",
    slug: "personal-development-assistant",
    tagline: "A prompt scorer that tells you what is missing before you run it.",
    summary:
      "A Claude Code plugin, /reprompt, that turns a raw request into a production-ready prompt through rounds of clarifying questions.",
    stack: ["Node.js", "Claude Code plugin"],
    githubUrl: "https://github.com/rd2080/Personal-Development-Assistant",
    details: {
      problem:
        "Most weak answers from an AI assistant start with a weak prompt, and the person writing it often cannot see which detail is missing. The goal was a prompt that is good enough to run the first time, without rewriting it by hand each time.",
      process: [
        {
          title: "Score first",
          body: "A script scores the prompt out of 10 across six dimensions: clarity, specificity, structure, constraints, verifiability and decomposition. The model does not mark its own work.",
        },
        {
          title: "Ask until it is good",
          body: "The assistant asks questions in rounds, with no fixed limit, until the prompt passes a gate and a coverage checklist is complete.",
        },
        {
          title: "Choose a technique",
          body: "It picks zero-shot, one-shot or few-shot and gives a reason. For examples it searches for real companies that already solve the problem.",
        },
        {
          title: "Write and log",
          body: "It writes the prompt in plain sections, scores the final text, and keeps a local run log that can be read, purged, or switched off.",
        },
      ],
      uniquePoints: [
        "The score comes from a six-dimension rubric (clarity, specificity, structure, constraints, verifiability, decomposition), not from the model, so it cannot flatter its own prompt.",
        "Only prompts that score 7/10 or above are released.",
        "Three run modes: an autonomous loop, a mode that asks before critical actions, and step by step.",
        "Reverse mode: write a prompt from an example output.",
        "Real examples for few-shot prompts, each with a source link and a fit score.",
      ],
      advantages: [
        "Runs only when you type /reprompt; normal prompts are never touched.",
        "Skip the questions at any point and get the assumptions listed.",
        "Logs stay on your machine, with common keys and tokens masked and sensitive files left out.",
        "Open source under the MIT licence, built on a six-dimension scorer from RePrompter.",
      ],
    },
  },
  {
    name: "Mental Health Matters",
    slug: "mental-health-matters",
    tagline: "An assessment that gives a chatbot something real to work from.",
    summary:
      "An assessment engine that turns answers into a structured profile and a downloadable report, which the chatbot then uses to reply.",
    stack: ["Python", "Generative AI", "Streamlit", "Prompt engineering"],
    details: {
      // DRAFT: problem statement. Confirm the wording.
      problem:
        "An assessment only helps if the person gets something useful back, and a chatbot that does not know the result gives generic replies. This project connects the two, so the conversation starts from where the person actually is.",
      process: [
        {
          title: "Build the assessment engine",
          body: "Turned the user's responses into a structured mental-health profile, with a downloadable report.",
        },
        {
          title: "Connect it to the chatbot",
          body: "Passed the assessment context into the chatbot, so its conversations are personal and grounded in that context.",
        },
        {
          title: "Design the exercise dashboard",
          body: "Designed a behavioural therapy-oriented exercise dashboard aligned with CBT principles and habit reinforcement.",
        },
      ],
      uniquePoints: [
        "The assessment result shapes the chatbot's replies, so they are not generic.",
        "The exercise dashboard follows CBT principles and reinforces habits.",
      ],
      advantages: [
        "Users get a downloadable report they can keep.",
        "One flow from assessment to conversation to daily exercises.",
      ],
    },
  },
];

// Projects that have a page: the only ones shown on the site.
export const projectsWithPages = projects.filter((p) => p.details);

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
