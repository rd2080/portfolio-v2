import { profile } from "@/content/profile";

export default function ContactPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-50">Contact</h1>
        <p className="max-w-xl text-lg leading-8 text-neutral-400">
          Email is the fastest way to reach me.
        </p>
      </header>
      <ul className="flex flex-col divide-y divide-neutral-800 text-lg">
        <li className="flex justify-between gap-6 py-5">
          <span className="text-neutral-500">Email</span>
          <a href={`mailto:${profile.email}`} className="text-neutral-100 hover:underline">
            {profile.email}
          </a>
        </li>
        <li className="flex justify-between gap-6 py-5">
          <span className="text-neutral-500">GitHub</span>
          <a href={profile.github} className="text-neutral-100 hover:underline">
            {profile.github.replace("https://", "")}
          </a>
        </li>
        <li className="flex justify-between gap-6 py-5">
          <span className="text-neutral-500">LinkedIn</span>
          <span className="text-neutral-600">link not set yet</span>
        </li>
      </ul>
    </div>
  );
}
