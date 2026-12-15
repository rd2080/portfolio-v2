import Link from "next/link";
import { profile } from "@/content/profile";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="border-b border-neutral-800">
      <nav className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link href="/" className="font-medium text-neutral-100 hover:text-white">
          {profile.name}
        </Link>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-400">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-neutral-100">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a href="/resume.pdf" className="text-neutral-100 hover:text-white">
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
