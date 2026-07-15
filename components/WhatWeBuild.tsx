"use client";

import { CheckCircle2 } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { INCLUDED_ITEMS } from "@/lib/constants";
import { BASE_PRODUCT, formatINR } from "@/lib/quoteLogic";

export default function WhatWeBuild() {
  return (
    <SectionWrapper id="included">
      <SectionHeading
        eyebrow="What's included"
        title={`Everything in ${BASE_PRODUCT.label}.`}
        copy={`Every launch starts at ${formatINR(
          BASE_PRODUCT.price
        )} and ships in ${BASE_PRODUCT.timeline}. Nothing here is an upsell — it's all included.`}
      />
      <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INCLUDED_ITEMS.map((item) => (
          <div
            key={item}
            className="flex items-center gap-3 rounded-xl border border-linen bg-cream px-5 py-4"
          >
            <CheckCircle2
              className="h-5 w-5 shrink-0 text-gold-dark"
              aria-hidden
            />
            <p className="text-sm font-medium text-charcoal">{item}</p>
          </div>
        ))}
      </div>

      <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-stone-500">
        Search Engine Ready includes page titles, meta descriptions, a
        sitemap, clean URLs, indexing setup, and analytics. We do not
        guarantee rankings.
      </p>
    </SectionWrapper>
  );
}
