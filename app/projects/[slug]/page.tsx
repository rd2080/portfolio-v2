import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, projectBySlug } from "@/content/projects";
import { Section, bodyText, listItem } from "@/components/Section";

export function generateStaticParams() {
  return projects.filter((p) => p.details).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  return { title: project ? `${project.name} | Rajeev Daga` : "Project not found" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project?.details) notFound();
  const d = project.details;

  return (
    <article className="flex flex-col gap-16">
      <header className="flex flex-col gap-5">
        <Link href="/projects" className="text-sm text-neutral-500 hover:text-neutral-200">
          ← All projects
        </Link>
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-50">{project.name}</h1>
        <p className={bodyText}>{project.summary}</p>
        <div className="flex flex-wrap gap-6 text-sm">
          {project.githubUrl ? (
            <a href={project.githubUrl} className="text-neutral-100 hover:underline">Code</a>
          ) : (
            <span className="text-neutral-600">Code: link not set yet</span>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} className="text-neutral-100 hover:underline">Live demo</a>
          )}
        </div>
      </header>

      <Section title="The question">
        <p className={bodyText}>{d.problem}</p>
      </Section>

      <Section title="How it was built">
        <ol className="flex flex-col gap-8">
          {d.process.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="w-6 shrink-0 font-mono text-sm text-neutral-600">{i + 1}</span>
              <div className="flex flex-col gap-2">
                <h3 className="font-medium text-neutral-100">{step.title}</h3>
                <p className="leading-7 text-neutral-300">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="What makes it different">
        <ul className="flex flex-col gap-3">
          {d.uniquePoints.map((point) => (
            <li key={point} className={listItem}>
              <span className="text-neutral-600">—</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Advantages">
        <ul className="flex flex-col gap-3">
          {d.advantages.map((point) => (
            <li key={point} className={listItem}>
              <span className="text-neutral-600">—</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="What failed and what is out of scope">
        <p className="text-neutral-500">Not recorded yet.</p>
      </Section>
    </article>
  );
}
