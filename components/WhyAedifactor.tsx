"use client";

import { Wand2, Timer, Feather, Cpu } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import PremiumCard from "./PremiumCard";

const DIFFERENTIATORS = [
  {
    icon: Wand2,
    title: "Done-for-you, not managed by you",
    copy: "We make the design decisions. You explain your business once — not five times to five different people.",
  },
  {
    icon: Timer,
    title: "Fast is a feature",
    copy: "Onboarding completes within 72 hours and your timeline starts immediately after. Launch-ready in about 14 days.",
  },
  {
    icon: Feather,
    title: "Beautiful is the minimum",
    copy: "Done beats perfect — but done still means professional, modern, and ready to show the world.",
  },
  {
    icon: Cpu,
    title: "Automation first",
    copy: "AI performs most of the production. A human handles quality assurance and every edge case.",
  },
];

export default function WhyAedifactor() {
  return (
    <SectionWrapper className="bg-cream">
      <SectionHeading
        eyebrow="North star"
        title="We don’t build websites. We launch businesses."
        copy="Every decision we make should save you time, reduce your stress, and get you online faster."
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
