"use client";

import { Quote } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import PremiumCard from "./PremiumCard";
import { TESTIMONIALS } from "@/lib/constants";

/**
 * Testimonials are data-driven via lib/constants.ts.
 * NOTE: the current entries are PLACEHOLDER marketing copy — replace them
 * with real, permissioned client stories before running heavy paid ads.
 */
export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials" className="bg-cream">
      <SectionHeading
        eyebrow="Testimonials"
        title="What it feels like to have it handled."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <PremiumCard key={t.name} className="!bg-white">
            <Quote className="h-6 w-6 text-gold/50" aria-hidden />
            <p className="mt-4 text-sm leading-relaxed text-stone-700">
              “{t.quote}”
            </p>
            <p className="mt-5 text-xs font-medium uppercase tracking-luxe text-stone-400">
              {t.name} · {t.role}
            </p>
          </PremiumCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
