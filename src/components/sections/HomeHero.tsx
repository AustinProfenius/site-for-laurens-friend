import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/lib/profile";
import { Button } from "@/components/ui/button";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(60%_55%_at_70%_20%,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_70%)]" />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-16 pb-20 md:grid-cols-[1.1fr_minmax(280px,0.9fr)] md:gap-16 md:px-8 md:pt-24 md:pb-28">
        <div className="order-2 md:order-1">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--accent)]">
            {profile.location}
          </p>
          <h1 className="font-serif text-[2.6rem] leading-[1.02] tracking-tight text-foreground sm:text-6xl md:text-7xl">
            {profile.name}.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            <span className="text-foreground">{profile.headline}.</span>{" "}
            {profile.shortPitch}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/experience">
              <Button size="lg">
                View experience
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                Get in touch
              </Button>
            </Link>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-sm text-muted underline-offset-4 transition-colors hover:text-[color:var(--accent)] hover:underline"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative mx-auto aspect-square w-56 max-w-md overflow-hidden rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--subtle)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.18)] sm:w-80 md:w-full">
            <Image
              src="/jack.jpg"
              alt={`${profile.name}, ${profile.headline}`}
              fill
              priority
              sizes="(min-width: 768px) 420px, 320px"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/5" />
          </div>
        </div>
      </div>
    </section>
  );
}
