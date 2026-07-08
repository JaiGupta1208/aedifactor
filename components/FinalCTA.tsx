"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { requestDoEverything } from "@/lib/quoteLogic";
import { trackEvent } from "@/lib/analytics";

export default function FinalCTA() {
  return (
    <SectionWrapper>
      <div className="relative overflow-hidden rounded-[2rem] bg-charcoal px-6 py-16 text-center sm:px-12 sm:py-24">
        {/* Subtle glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-gold/20 blur-3xl"
        />

        <p className="eyebrow relative !text-gold-light">
          Stop waiting for the perfect time
        </p>
        <h2 className="relative mx-auto mt-4 max-w-2xl font-display text-3xl font-medium leading-tight text-ivory sm:text-5xl">
          Let us handle the boring bit.
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-base leading-relaxed text-stone-300">
          Tell us what you are building. We will help you figure out what needs
          to be created, what can wait, and what the cleanest first version
          should look like.
        </p>

        <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#quote"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ivory px-8 py-4 text-sm font-medium text-charcoal transition-all duration-300 hover:bg-gold-whisper hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            onClick={() =>
              trackEvent("cta_click", {
                location: "final_cta",
                label: "Get your custom quote",
              })
            }
          >
            Get your custom quote
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-600 px-8 py-4 text-sm font-medium text-ivory transition-all duration-300 hover:border-gold-light hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            onClick={() => {
              trackEvent("cta_click", {
                location: "final_cta",
                label: "I don't know what I need",
              });
              requestDoEverything();
            }}
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            I don’t know what I need
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}
