"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { trackEvent } from "@/lib/analytics";
import { BASE_PRODUCT, formatINR } from "@/lib/quoteLogic";

export default function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <SectionWrapper>
      <div
        ref={ref}
        className="relative overflow-hidden rounded-[2rem] bg-charcoal px-6 py-16 text-center sm:px-12 sm:py-24"
      >
        {/* Glow drifts with scroll */}
        <motion.div
          aria-hidden
          style={{ y: glowY }}
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-gold/20 blur-3xl"
        />

        <p className="eyebrow relative !text-gold-light">
          Stop waiting for the perfect time
        </p>
        <h2 className="relative mx-auto mt-4 max-w-2xl font-display text-3xl font-medium leading-tight text-ivory sm:text-5xl">
          Your business, launch-ready in {BASE_PRODUCT.timeline}.
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-base leading-relaxed text-stone-300">
          Explain your business once. We’ll handle the structure, copy,
          design, and setup — and hand you a working, professional website,
          starting at {formatINR(BASE_PRODUCT.price)}.
        </p>

        <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#start"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ivory px-8 py-4 text-sm font-medium text-charcoal transition-all duration-300 hover:bg-gold-whisper hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            onClick={() =>
              trackEvent("cta_click", {
                location: "final_cta",
                label: "Start your launch",
              })
            }
          >
            Start your launch
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="#faq"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-600 px-8 py-4 text-sm font-medium text-ivory transition-all duration-300 hover:border-gold-light hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            onClick={() =>
              trackEvent("cta_click", {
                location: "final_cta",
                label: "Read the FAQ",
              })
            }
          >
            Read the FAQ
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
