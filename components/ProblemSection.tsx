"use client";

import { CloudOff, ListChecks, Lightbulb, Users } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import PremiumCard from "./PremiumCard";

const PAINS = [
  {
    icon: CloudOff,
    title: "Your idea is clear in your head, but not online",
    copy: "We turn scattered thoughts into a polished structure people can understand.",
  },
  {
    icon: ListChecks,
    title: "The setup work is slowing you down",
    copy: "Website, copy, pages, buttons, tools, and launch details are handled for you.",
  },
  {
    icon: Lightbulb,
    title: "Your offer needs to feel obvious",
    copy: "We use research-backed and psychology-backed copywriting to make your value clear.",
  },
  {
    icon: Users,
    title: "You are tired of coordinating everything",
    copy: "Instead of hiring five different people, you get one focused build sprint.",
  },
];

export default function ProblemSection() {
  return (
    <SectionWrapper className="bg-cream">
      <SectionHeading
        eyebrow="The real problem"
        title="Your business should not be stuck because the setup feels exhausting."
        copy="You may know what you want to sell, but the setup work gets messy fast: website, copy, structure, design, tools, booking links, payment direction, basic launch assets, and a hundred small decisions. aedifactor handles the boring bit so you can focus on the work that actually matters."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PAINS.map((pain) => (
          <PremiumCard key={pain.title} className="!bg-white">
            <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-sand">
              <pain.icon className="h-5 w-5 text-charcoal" aria-hidden />
            </span>
            <h3 className="font-display text-lg font-medium leading-snug text-ink">
              {pain.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
              {pain.copy}
            </p>
          </PremiumCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
