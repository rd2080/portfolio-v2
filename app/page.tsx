import Link from "next/link";
import { profile } from "@/content/profile";
import { Timeline } from "@/components/Timeline";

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

      <section className="flex flex-col gap-5">
        <h2 className="text-sm uppercase tracking-widest text-neutral-500">About</h2>
        <p className="max-w-xl text-lg leading-8 text-neutral-200">{profile.about}</p>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="text-sm uppercase tracking-widest text-neutral-500">Professional summary</h2>
        <p className="max-w-xl leading-8 text-neutral-400">{profile.summary}</p>
      </section>

      <section className="flex flex-col gap-10">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">Experience</h2>
          <Link href="/experience" className="text-sm text-neutral-400 hover:text-neutral-100">
            Full timeline →
          </Link>
        </div>
        <Timeline />
      </section>

      <section className="flex flex-wrap gap-6 text-sm text-neutral-400">
        <Link href="/projects" className="hover:text-neutral-100">Projects</Link>
        <a href="/resume.pdf" className="text-neutral-100 hover:underline">Resume</a>
        <Link href="/contact" className="hover:text-neutral-100">Contact</Link>
      </section>
    </div>
  );
}
