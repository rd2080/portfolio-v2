import { experiences } from "@/content/experience";

export default function ExperiencePage() {
  return (
    <div className="flex flex-col gap-16">
      <header className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-50">Experience</h1>
      </header>
      {experiences.map((job) => (
        <section key={job.slug} className="flex flex-col gap-6 border-t border-neutral-800 pt-12">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-medium text-neutral-50">{job.role}</h2>
            <p className="text-sm text-neutral-500">
              {job.company} · {job.location} · {job.period}
            </p>
          </div>
          <p className="text-lg text-neutral-200">{job.headline}</p>
          <p className="max-w-xl leading-8 text-neutral-400">{job.summary}</p>
          <dl className="grid gap-4 sm:grid-cols-3">
            {job.details.impact.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-2 rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
                <dt className="text-sm text-neutral-500">{stat.label}</dt>
                <dd className="text-3xl font-semibold text-neutral-50">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
