import Link from "next/link";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { experiences } from "@/content/experience";

const featured = projects.slice(0, 3);
const roles = experiences.slice(0, 2);

export default function Home() {
  return (
    <div className="flex flex-col gap-20">
      <section className="flex flex-col gap-6">
        <p className="text-sm text-neutral-500">{profile.role}</p>
        <h1 className="text-5xl font-semibold tracking-tight text-neutral-50 sm:text-6xl">
          {profile.name}
        </h1>
        <p className="max-w-xl text-lg leading-8 text-neutral-300">{profile.intro}</p>
      </section>

      <section className="flex flex-col gap-8">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">Projects</h2>
          <Link href="/projects" className="text-sm text-neutral-400 hover:text-neutral-100">
            All projects →
          </Link>
        </div>
        <ul className="flex flex-col divide-y divide-neutral-800">
          {featured.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="group flex flex-col gap-2 py-6">
                <span className="text-xl font-medium text-neutral-50 group-hover:underline">
                  {project.name}
                </span>
                <span className="leading-7 text-neutral-400">
                  {project.tagline ?? project.summary}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-8">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">Experience</h2>
          <Link href="/experience" className="text-sm text-neutral-400 hover:text-neutral-100">
            Full history →
          </Link>
        </div>
        <ul className="flex flex-col divide-y divide-neutral-800">
          {roles.map((job) => (
            <li key={job.slug} className="flex flex-col gap-2 py-6">
              <span className="text-xl font-medium text-neutral-50">{job.role}</span>
              <span className="text-sm text-neutral-500">
                {job.company} · {job.period}
              </span>
              <span className="leading-7 text-neutral-400">{job.headline}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm uppercase tracking-widest text-neutral-500">About</h2>
        <p className="max-w-xl text-lg leading-8 text-neutral-300">{profile.about}</p>
      </section>

      <section className="flex flex-wrap gap-6 text-sm text-neutral-400">
        <a href="/resume.pdf" className="text-neutral-100 hover:underline">Resume</a>
        <a href={`mailto:${profile.email}`} className="hover:text-neutral-100">Email</a>
        <a href={profile.github} className="hover:text-neutral-100">GitHub</a>
      </section>
    </div>
  );
}
