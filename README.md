# Rajeev Daga: portfolio

A portfolio for an engineer working across enterprise planning, data and AI. Built with Next.js (App Router) and Tailwind CSS.

## Run it

```bash
npm install
npm run dev     # local dev server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

## Pages

- `/` Home: name, role, intro, about, skills and three featured projects
- `/projects` Projects, filterable by tool, each with its business question
- `/projects/[slug]` Case study: business question, process, differentiators, advantages
- `/experience` Roles with headline results
- `/writing` Case studies list
- `/contact` Email, GitHub and LinkedIn (placeholder)
- `/resume.pdf` Resume

## Where content lives

- `content/profile.ts` name, role, intro, about, skills, contact
- `content/projects.ts` projects and case-study details
- `content/experience.ts` roles and impact numbers

## What was tried

- Guidance from DataTalks and Colorlib applied as rules: business question first, one measured result per project, tool tags and filters, code links, and a README that says what was tried.
- Plain pages with no 3D or animation library, so pages stay fast on mobile.

## What did not work or is not finished

- Two projects have no code repository link yet (Bulking App, Mental Health Matters), so the site shows "link not set yet".
- Projects do not yet have measured results in `content/projects.ts`, so the Projects page shows "not recorded yet". Add a number to each project to fill this in.
- The "what failed and what is out of scope" section on each case study says "not recorded yet" until those notes are written.
- LinkedIn URL is not set yet.

## Known limitations

- Content is hand-edited in TypeScript files, with no CMS.
- The contact page has no form, by design; it uses email and profile links.
