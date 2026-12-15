import Link from "next/link";
import { projectsWithPages } from "@/content/projects";

export default function WritingPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-50">Writing</h1>
        <p className="max-w-xl text-lg leading-8 text-neutral-400">
          Case studies. Each one covers the question, how it was built and what it changed.
        </p>
      </header>
      <ul className="flex flex-col divide-y divide-neutral-800">
        {projectsWithPages.map((project) => (
          <li key={project.slug} className="py-6">
            <Link href={`/projects/${project.slug}`} className="group flex flex-col gap-2">
              <span className="text-xl font-medium text-neutral-50 group-hover:underline">
                {project.name}
              </span>
              <span className="leading-7 text-neutral-400">{project.tagline ?? project.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
