import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
};

export function PageHeader({ eyebrow, title, subtitle, className }: Props) {
  return (
    <header className={cn("mx-auto w-full max-w-3xl", className)}>
      {eyebrow && (
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--accent)]">
          {eyebrow}
        </p>
      )}
      <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-foreground md:text-6xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          {subtitle}
        </p>
      )}
      <div className="mt-10 h-px w-16 bg-[color:var(--accent)]" />
    </header>
  );
}
