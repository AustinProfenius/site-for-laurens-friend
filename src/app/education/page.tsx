import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { EducationList } from "@/components/sections/EducationList";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Jack Reilly's education: dual BBA in Finance and Economics from the University of Missouri-Columbia, and Kirkwood High School.",
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-6 pt-20 pb-4 md:px-8 md:pt-28">
        <PageHeader
          eyebrow="Education"
          title="A foundation in markets and incentives."
          subtitle="Dual BBA from Mizzou — Finance for the mechanics, Economics for the why."
        />
      </div>
      <EducationList />
    </>
  );
}
