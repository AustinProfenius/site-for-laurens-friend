import { profile } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function EducationList() {
  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-16 md:px-8 md:py-20">
      <div className="space-y-10">
        {profile.education.map((entry, i) => (
          <Reveal key={`${entry.school}-${i}`} delay={0.05 * i}>
            <article className="rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-7 md:p-10">
              <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-6">
                <h2 className="font-serif text-2xl leading-tight tracking-tight text-foreground md:text-3xl">
                  {entry.school}
                </h2>
                <p className="text-sm text-muted">{entry.period}</p>
              </div>
              <p className="mt-3 text-base text-muted md:text-lg">
                {entry.degree}
              </p>
              {entry.notes && (
                <p className="mt-5 max-w-2xl border-t border-[color:var(--hairline)] pt-5 text-base leading-relaxed text-muted">
                  {entry.notes}
                </p>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
