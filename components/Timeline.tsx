import { experiences } from "@/content/experience";
import { listItem } from "@/components/Section";

// A vertical timeline. The role leads; the headline is secondary.
// `detailed` adds the summary and highlights for each role (used on the Experience page).
export function Timeline({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="relative ml-2 flex flex-col gap-14 border-l border-neutral-800 pl-8">
      {experiences.map((job) => (
        <li key={job.slug} className="relative flex flex-col gap-3">
          <span className="absolute -left-[37px] top-2 size-2.5 rounded-full bg-neutral-100 ring-4 ring-neutral-950" />
          <p className="text-sm text-neutral-500">{job.period}</p>
          <h3 className="text-xl font-medium text-neutral-50">{job.role}</h3>
          <p className="text-sm text-neutral-500">
            {job.company} · {job.location}
          </p>
          {detailed ? (
            <>
              <p className="pt-2 text-neutral-300">{job.headline}</p>
              <p className="max-w-xl leading-8 text-neutral-400">{job.summary}</p>
              <ul className="flex flex-col gap-3 pt-2">
                {job.highlights.map((point) => (
                  <li key={point} className={listItem}>
                    <span className="text-neutral-600">—</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
