import { profile } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function AboutStrengths() {
  return (
    <section className="border-t border-[color:var(--hairline)] bg-[color:var(--subtle)]/40">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-8 md:py-24">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--accent)]">
            Strengths
          </p>
          <h2 className="mt-5 max-w-2xl font-serif text-3xl leading-tight tracking-tight text-foreground md:text-4xl">
            How I show up for a team.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3">
          {profile.skills.map((group, i) => (
            <Reveal key={group.group} delay={0.06 * (i + 1)}>
              <div className="border-t border-[color:var(--hairline)] pt-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  {group.group}
                </h3>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-serif text-2xl leading-snug tracking-tight text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
