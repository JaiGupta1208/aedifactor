"use client";

import { Wand2, Brain, Feather, SlidersHorizontal } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import PremiumCard from "./PremiumCard";

const DIFFERENTIATORS = [
  {
    icon: Wand2,
    title: "Done-for-you execution",
    copy: "We handle the structure, copy, website, and setup details.",
  },
  {
    icon: Brain,
    title: "Research-backed copy",
    copy: "Your messaging is shaped around customer psychology, not random pretty words.",
  },
  {
    icon: Feather,
    title: "Premium without the agency drag",
    copy: "A focused sprint instead of months of back-and-forth.",
  },
  {
    icon: SlidersHorizontal,
    title: "Flexible scope",
    copy: "Start small or choose the full “help me do everything” path.",
  },
];

export default function WhyAedifactor() {
  return (
    <SectionWrapper className="bg-cream">
      <SectionHeading
        eyebrow="Why aedifactor"
        title="Because the boring bit is usually what stops people."
        copy="Most people do not fail to launch because they lack ideas. They get stuck because the setup work becomes too much: the pages, copy, structure, design, buttons, tools, and tiny decisions. aedifactor handles that layer so you can focus on your product, your customers, and the work only you can do."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {DIFFERENTIATORS.map((item) => (
          <PremiumCard key={item.title} className="flex gap-5 !bg-white">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-whisper">
              <item.icon className="h-5 w-5 text-gold-dark" aria-hidden />
            </span>
            <div>
              <h3 className="font-display text-xl font-medium text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {item.copy}
              </p>
            </div>
          </PremiumCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
