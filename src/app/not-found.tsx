import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 px-6 py-32 md:px-8 md:py-40">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--accent)]">
        404
      </p>
      <h1 className="font-serif text-5xl leading-tight tracking-tight text-foreground md:text-6xl">
        We couldn't find that page.
      </h1>
      <p className="max-w-xl text-lg text-muted">
        The link may be broken, or the page may have moved. Try heading back home.
      </p>
      <Link href="/" className="mt-4">
        <Button size="lg">Back to home</Button>
      </Link>
    </section>
  );
}
