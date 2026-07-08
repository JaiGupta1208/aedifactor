"use client";

import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import PremiumCard from "./PremiumCard";

const METRICS = [
  { value: "7", label: "day build sprint" },
  { value: "Aa", label: "research-backed messaging" },
  { value: "◆", label: "premium design system" },
  { value: "✓", label: "done-for-you setup" },
];

export default function Results() {
  return (
    <SectionWrapper>
      <SectionHeading
        eyebrow="What you get"
        title="Built to make the first version feel serious."
        copy="A beautiful front. A business that feels ready."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((metric) => (
          <PremiumCard key={metric.label} className="!bg-white text-center">
            <p className="font-display text-5xl font-semibold text-gold-dark">
              {metric.value}
            </p>
            <p className="mt-3 text-sm leading-snug text-stone-600">
              {metric.label}
            </p>
          </PremiumCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
