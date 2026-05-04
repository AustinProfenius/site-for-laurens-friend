import { profile } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function AboutBio() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16 md:px-8 md:py-20">
      <Reveal>
        <div className="space-y-7 text-lg leading-relaxed text-foreground md:text-xl md:leading-[1.7]">
          {profile.about.map((p, i) => (
            <p key={i} className={i === 0 ? "" : "text-muted"}>
              {p}
            </p>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <figure className="mt-14 border-l-2 border-[color:var(--accent)] pl-6">
          <blockquote className="font-serif text-2xl italic leading-snug tracking-tight text-foreground md:text-3xl">
            “Frame both success and failure as milestones — not endpoints.”
          </blockquote>
          <figcaption className="mt-3 text-sm text-muted">
            The lesson Jack carries with him from Mizzou.
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
