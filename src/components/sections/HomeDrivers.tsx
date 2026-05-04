import { profile } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function HomeDrivers() {
  return (
    <section className="border-t border-[color:var(--hairline)]">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-8 md:py-24">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--accent)]">
            What drives me
          </p>
          <h2 className="mt-5 max-w-2xl font-serif text-3xl leading-tight tracking-tight text-foreground md:text-4xl">
            Three things keep me showing up.
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {profile.drivers.map((d, i) => (
            <Reveal key={d.title} delay={0.06 * (i + 1)}>
              <div className="flex h-full flex-col gap-4 border-t border-[color:var(--hairline)] pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  0{i + 1}
                </p>
                <h3 className="font-serif text-2xl leading-snug tracking-tight text-foreground">
                  {d.title}
                </h3>
                <p className="text-base leading-relaxed text-muted">
                  {d.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
