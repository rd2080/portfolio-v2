import { Timeline } from "@/components/Timeline";

export default function ExperiencePage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-50">Experience</h1>
      </header>
      <Timeline detailed />
    </div>
  );
}
