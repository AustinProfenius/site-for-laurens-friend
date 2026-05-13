import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/profile";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-[color:var(--hairline)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Image
              src="/jr-logo.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-md shadow-sm"
            />
            <p className="font-serif text-2xl text-foreground">{profile.name}</p>
          </div>
          <p className="max-w-md text-sm text-muted">{profile.headline} · {profile.location}</p>
        </div>

        <div className="flex flex-col gap-6 md:items-end">
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-[color:var(--accent)]"
            >
              LinkedIn ↗
            </a>
          </nav>
          <p className="text-xs text-muted">© {year} {profile.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
