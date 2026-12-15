import type { ReactNode } from "react";

// One section style for the whole site: same heading, same spacing, optional link on the right.
export function Section({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-sm uppercase tracking-widest text-neutral-500">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

// The body style used under every section heading.
export const bodyText = "max-w-xl text-lg leading-8 text-neutral-200";
export const listItem = "flex gap-3 leading-7 text-neutral-300";
