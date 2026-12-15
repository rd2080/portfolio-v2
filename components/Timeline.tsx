import { experiences } from "@/content/experience";

// A vertical timeline. `detailed` adds the impact numbers and summary for each role.
export function Timeline({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="relative ml-2 flex flex-col gap-14 border-l border-neutral-800 pl-8">
      {experiences.map((job) => (
        <li key={job.slug} className="relative flex flex-col gap-4">
          <span className="absolute -left-[37px] top-1.5 size-2.5 rounded-full bg-neutral-100 ring-4 ring-neutral-950" />
          <p className="text-sm text-neutral-500">{job.period}</p>
          <div className="flex flex-col gap-1">
            <h3 className="text-xl font-medium text-neutral-50">{job.role}</h3>
            <p className="text-sm text-neutral-500">
              {job.company} · {job.location}
            </p>
          </div>
          <p className="text-lg text-neutral-200">{job.headline}</p>
          {detailed && (
            <>
              <p className="max-w-xl leading-8 text-neutral-400">{job.summary}</p>
              <dl className="grid gap-4 sm:grid-cols-3">
                {job.details.impact.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col gap-2 rounded-lg border border-neutral-800 bg-neutral-900/50 p-5"
                  >
                    <dt className="text-sm text-neutral-500">{stat.label}</dt>
                    <dd className="text-3xl font-semibold text-neutral-50">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
