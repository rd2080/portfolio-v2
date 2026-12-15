import { projects } from "@/content/projects";
import { ProjectFilter } from "./ProjectFilter";

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-50">Projects</h1>
        <p className="max-w-xl text-lg leading-8 text-neutral-400">
          Each project starts with the question it answers. Filter by tool to narrow the list.
        </p>
      </header>
      <ProjectFilter projects={projects} />
    </div>
  );
}
