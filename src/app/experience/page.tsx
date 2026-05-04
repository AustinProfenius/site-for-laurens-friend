import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Jack Reilly's professional experience: Wells Fargo Finance Risk Management roles, Wells Fargo internships, and earlier work in accounting.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-6 pt-20 pb-4 md:px-8 md:pt-28">
        <PageHeader
          eyebrow="Experience"
          title="A path through risk and lending."
          subtitle="Three rotations across Wells Fargo's Finance Risk and Consumer Lending organizations — plus the internships that got me there."
        />
      </div>
      <ExperienceTimeline />
    </>
  );
}
