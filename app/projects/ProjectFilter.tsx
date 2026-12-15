"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/content/projects";

const chip = (on: boolean) =>
  `rounded-full border px-3 py-1 text-sm transition-colors ${
    on
      ? "border-neutral-100 bg-neutral-100 text-neutral-900"
      : "border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-neutral-200"
  }`;

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string | null>(null);
  const tags = Array.from(new Set(projects.flatMap((p) => p.stack))).sort();
  const shown = active ? projects.filter((p) => p.stack.includes(active)) : projects;

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by tool">
        <button
          type="button"
          onClick={() => setActive(null)}
          className={chip(active === null)}
          aria-pressed={active === null}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActive(tag)}
            className={chip(active === tag)}
            aria-pressed={active === tag}
          >
            {tag}
          </button>
        ))}
      </div>

      <ul className="flex flex-col divide-y divide-neutral-800">
        {shown.map((project) => (
          <li key={project.slug} className="flex flex-col gap-4 py-8">
            <Link href={`/projects/${project.slug}`} className="text-2xl font-medium text-neutral-50 hover:underline">
              {project.name}
            </Link>
            <p className="leading-7 text-neutral-300">{project.tagline ?? project.summary}</p>
            <p className="leading-7 text-neutral-500">
              <span className="text-neutral-400">Question: </span>
              {project.details?.problem ?? project.summary}
            </p>
            <p className="text-sm text-neutral-500">
              <span className="text-neutral-400">Measured result: </span>
              not recorded yet
            </p>
            <p className="text-sm text-neutral-500">{project.stack.join(" · ")}</p>
            <div className="flex flex-wrap gap-6 text-sm">
              <Link href={`/projects/${project.slug}`} className="text-neutral-100 hover:underline">
                Read case study →
              </Link>
              {project.githubUrl ? (
                <a href={project.githubUrl} className="text-neutral-400 hover:text-neutral-100">
                  Code
                </a>
              ) : (
                <span className="text-neutral-600">Code: link not set yet</span>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} className="text-neutral-400 hover:text-neutral-100">
                  Live demo
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
