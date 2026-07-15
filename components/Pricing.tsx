"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import PremiumCard from "./PremiumCard";
import { INCLUDED_ITEMS } from "@/lib/constants";
import { ADD_ONS, BASE_PRODUCT, CARE_PLAN, formatINR } from "@/lib/quoteLogic";
import { trackEvent } from "@/lib/analytics";

export default function Pricing() {
  return (
    <SectionWrapper id="pricing" className="bg-cream">
      <SectionHeading
        eyebrow="Pricing"
        title="One flagship product. A short, honest add-on menu."
        copy="Start at a premium-mid-market price for a done-for-you launch. Add only what your business actually needs."
      />

      <div className="mx-auto max-w-6xl">
        {/* Flagship card */}
        <PremiumCard className="mb-8 !bg-white !p-8 sm:!p-10" hover={false}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-whisper px-3 py-1.5 text-xs font-medium text-gold-dark">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Flagship product
              </span>
              <h3 className="mt-4 font-display text-2xl font-medium text-ink sm:text-3xl">
                {BASE_PRODUCT.label}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-600">
                A complete, launch-ready website — {INCLUDED_ITEMS.length}{" "}
                deliverables included, one structured revision, live in{" "}
                {BASE_PRODUCT.timeline}.
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-display text-4xl font-semibold text-ink">
                {formatINR(BASE_PRODUCT.price)}
              </p>
              <a
                href="#start"
                className="btn-primary mt-4 w-full sm:w-auto"
                onClick={() =>
                  trackEvent("pricing_card_selected", {
                    card: BASE_PRODUCT.label,
                  })
                }
              >
                Start your launch
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </PremiumCard>

        {/* Add-ons */}
        <p className="eyebrow mb-4">AI recommended add-ons</p>
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ADD_ONS.map((addOn) => (
            <PremiumCard key={addOn.id} className="!bg-white !p-6">
              <p className="font-display text-lg font-medium text-ink">
                {addOn.label}
              </p>
              <p className="mt-1 text-xs uppercase tracking-luxe text-stone-400">
                {addOn.purpose}
              </p>
              <p className="mt-4 text-sm font-semibold text-gold-dark">
                {addOn.price === null
                  ? "Priced on request"
                  : `+${formatINR(addOn.price)}`}
              </p>
            </PremiumCard>
          ))}
          <PremiumCard className="!bg-white !p-6">
            <p className="font-display text-lg font-medium text-ink">
              Extra Landing Page
            </p>
            <p className="mt-1 text-xs uppercase tracking-luxe text-stone-400">
              Growth
            </p>
            <p className="mt-4 text-sm font-semibold text-gold-dark">
              +₹7,500 / page
            </p>
          </PremiumCard>
        </div>

        {/* Care Plan */}
        <PremiumCard className="!border-gold/30 bg-gradient-to-br from-gold-whisper to-white !p-8" hover={false}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-medium text-ink">
                {CARE_PLAN.label}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-600">
                Keep your launch running smoothly: {CARE_PLAN.includes.join(", ").toLowerCase()}.
              </p>
            </div>
            <p className="font-display text-2xl font-semibold text-ink">
              {formatINR(CARE_PLAN.price)}
              <span className="text-sm font-normal text-stone-500">
                {CARE_PLAN.cadence}
              </span>
            </p>
          </div>
        </PremiumCard>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-stone-500">
          One structured revision is included with every launch. Minor copy,
          factual, image, colour, and layout refinements are included. Major
          redesigns, new pages, new functionality, or a changed business
          direction require a Major Revision Pack. Final pricing depends on
          scope, timeline, and any custom requirements.
        </p>
      </div>
    </SectionWrapper>
  );
}
