"use client";

import { Check } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { CORE_PHILOSOPHY } from "@/lib/constants";

export default function ProblemSection() {
  return (
    <SectionWrapper className="bg-cream">
      <SectionHeading
        eyebrow="How we think about this"
        title="One core product. Done properly."
        copy="Most businesses don’t need endless customization — they need a professional online presence that actually ships. So we build one thing, and we build it well."
      />
      <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
        {CORE_PHILOSOPHY.map((line) => (
          <div
            key={line}
            className="flex items-center gap-3 rounded-xl border border-linen bg-white px-5 py-4 shadow-soft"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-whisper">
              <Check className="h-3.5 w-3.5 text-gold-dark" aria-hidden />
            </span>
            <p className="text-sm font-medium text-charcoal">{line}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
