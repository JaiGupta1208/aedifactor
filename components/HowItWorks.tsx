"use client";

import { ArrowRight } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { trackEvent } from "@/lib/analytics";
import { BASE_PRODUCT } from "@/lib/quoteLogic";

const STEPS = [
  {
    title: "Onboard",
    copy: "You explain your business once and upload your assets through a simple onboarding form. Onboarding completes within 72 hours.",
  },
  {
    title: "We build",
    copy: "Your timeline starts once onboarding is complete. We handle the structure, copy, design, and every setup decision — automation does most of the work, a human does the quality review.",
  },
  {
    title: "Review",
    copy: "You review the finished site. One structured revision is included — minor copy, image, colour, and layout refinements.",
  },
  {
    title: "Launch",
    copy: "Domain connected, hosting managed, SSL live, business email set up, and your credentials and launch guide handed over.",
  },
];

export default function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works">
      <SectionHeading
        eyebrow="How it works"
        title={`Launch-ready in ${BASE_PRODUCT.timeline}.`}
        copy="Communication happens over email or portal — no daily meetings, no open-ended back-and-forth."
      />

      <ol className="relative mx-auto max-w-3xl">
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative flex gap-6 pb-10 last:pb-0 sm:gap-8">
            <div className="flex flex-col items-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold-whisper font-display text-sm font-semibold text-gold-dark">
                {i + 1}
              </span>
              {i < STEPS.length - 1 && (
                <span aria-hidden className="mt-2 w-px flex-1 bg-linen" />
              )}
            </div>

            <div className="pb-2 pt-1.5">
              <h3 className="font-display text-xl font-medium text-ink">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600">
                {step.copy}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-14 text-center">
        <a
          href="#start"
          className="btn-primary"
          onClick={() =>
            trackEvent("cta_click", {
              location: "how_it_works",
              label: "Start your launch",
            })
          }
        >
          Start your launch
          <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </SectionWrapper>
  );
}
