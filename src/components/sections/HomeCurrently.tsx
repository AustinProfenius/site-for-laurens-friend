import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function HomeCurrently() {
  const current = profile.experience[0]?.roles[0];
  if (!current) return null;
  const company = profile.experience[0]?.company ?? "";

  return (
    <section className="border-t border-[color:var(--hairline)] bg-[color:var(--subtle)]/40">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-8 md:py-24">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--accent)]">
            Currently
          </p>
          <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl leading-tight tracking-tight text-foreground md:text-4xl">
                {current.title}
              </h2>
              <p className="mt-3 text-base text-muted md:text-lg">
                {company} · {current.period}
                {current.duration ? ` · ${current.duration}` : ""}
              </p>
            </div>
            <Link
              href="/experience"
              className="group inline-flex items-center gap-2 self-start text-sm font-medium text-foreground transition-colors hover:text-[color:var(--accent)]"
            >
              See full timeline
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-3 text-base leading-relaxed text-muted md:grid-cols-2">
            {current.bullets.map((b, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2 inline-block h-px w-4 shrink-0 bg-[color:var(--accent)]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
