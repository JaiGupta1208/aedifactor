"use client";

import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import PremiumCard from "./PremiumCard";
import { BASE_PRODUCT } from "@/lib/quoteLogic";

const METRICS = [
  { value: "14", label: "days, start to launch" },
  { value: "1", label: "structured revision included" },
  { value: "72h", label: "onboarding window" },
  { value: "◆", label: "one core product, done properly" },
];

export default function Results() {
  return (
    <SectionWrapper>
      <SectionHeading
        eyebrow="What you get"
        title="Built to make the first version feel serious."
        copy={`A complete ${BASE_PRODUCT.label} — not a work-in-progress.`}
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
