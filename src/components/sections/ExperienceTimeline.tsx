import { profile } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function ExperienceTimeline() {
  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-16 md:px-8 md:py-20">
      <ol className="relative space-y-16 border-l border-[color:var(--hairline)] pl-8 md:pl-12">
        {profile.experience.map((company, ci) => (
          <li key={`${company.company}-${ci}`} className="relative">
            <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-[color:var(--accent)] bg-[color:var(--background)] md:-left-[49px]" />

            <Reveal>
              <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-serif text-3xl leading-tight tracking-tight text-foreground md:text-4xl">
                  {company.company}
                </h2>
                {company.employmentType && (
                  <span className="text-xs uppercase tracking-[0.14em] text-muted">
                    {company.employmentType}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted">
                {[company.totalDuration, company.location]
                  .filter(Boolean)
                  .join(" · ")}
              </p>

              <div className="mt-8 space-y-10">
                {company.roles.map((role, ri) => (
                  <article
                    key={`${role.title}-${ri}`}
                    className="border-t border-[color:var(--hairline)] pt-6"
                  >
                    <h3 className="font-serif text-xl leading-snug tracking-tight text-foreground md:text-2xl">
                      {role.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">
                      {[role.period, role.duration].filter(Boolean).join(" · ")}
                    </p>
                    <ul className="mt-5 space-y-3">
                      {role.bullets.map((b, bi) => (
                        <li
                          key={bi}
                          className="flex gap-3 text-base leading-relaxed text-muted"
                        >
                          <span className="mt-2 inline-block h-px w-4 shrink-0 bg-[color:var(--accent)]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
