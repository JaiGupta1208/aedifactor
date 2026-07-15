"use client";

import { Check, X } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import PremiumCard from "./PremiumCard";
import { IDEAL_CUSTOMER, NOT_FOR } from "@/lib/constants";

export default function WhoItsFor() {
  return (
    <SectionWrapper className="bg-cream">
      <SectionHeading
        eyebrow="Who it's for"
        title="Built for founders who want it handled, not managed."
      />
      <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
        <PremiumCard className="!bg-white" hover={false}>
          <p className="eyebrow mb-4 !text-gold-dark">Ideal customer</p>
          <ul className="space-y-3">
            {IDEAL_CUSTOMER.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                  aria-hidden
                />
                <span className="text-sm text-charcoal">{item}</span>
              </li>
            ))}
          </ul>
        </PremiumCard>

        <PremiumCard className="!bg-white" hover={false}>
          <p className="eyebrow mb-4 !text-stone-400">Not for</p>
          <ul className="space-y-3">
            {NOT_FOR.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <X
                  className="mt-0.5 h-4 w-4 shrink-0 text-stone-400"
                  aria-hidden
                />
                <span className="text-sm text-stone-500">{item}</span>
              </li>
            ))}
          </ul>
        </PremiumCard>
      </div>
    </SectionWrapper>
  );
}
