import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { AboutBio } from "@/components/sections/AboutBio";
import { AboutStrengths } from "@/components/sections/AboutStrengths";

export const metadata: Metadata = {
  title: "About",
  description:
    "Jack Reilly is a Finance Risk Associate at Wells Fargo, a Mizzou graduate with a dual BBA in Finance and Economics, and a self-described learning fanatic.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-6 pt-20 pb-4 md:px-8 md:pt-28">
        <PageHeader
          eyebrow="About"
          title="A learner, by habit."
          subtitle="Risk professional by day. Storyteller, reader, and lifelong student the rest of the time."
        />
      </div>
      <AboutBio />
      <AboutStrengths />
    </>
  );
}
