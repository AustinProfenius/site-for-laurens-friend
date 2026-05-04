import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Jack Reilly. Send a message or connect on LinkedIn.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-6 pt-20 pb-4 md:px-8 md:pt-28">
        <PageHeader
          eyebrow="Contact"
          title="Let's talk."
          subtitle="Whether it's a question, an introduction, or an opportunity worth exploring — happy to hear from you."
        />
      </div>

      <section className="mx-auto w-full max-w-3xl px-6 py-16 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_auto] md:items-start md:gap-16">
          <div className="order-2 md:order-1">
            <ContactForm />
          </div>

          <aside className="order-1 space-y-6 md:order-2 md:w-56">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                Based in
              </p>
              <p className="mt-2 font-serif text-xl text-foreground">
                {profile.location}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                Elsewhere
              </p>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block font-serif text-xl text-foreground underline-offset-4 transition-colors hover:text-[color:var(--accent)] hover:underline"
              >
                LinkedIn ↗
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
