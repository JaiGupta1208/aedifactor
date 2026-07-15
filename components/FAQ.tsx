"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { cn } from "@/lib/utils";
import { BASE_PRODUCT, CARE_PLAN, formatINR } from "@/lib/quoteLogic";

const FAQS = [
  {
    q: "What exactly is Aedifactor Launch™?",
    a: `A productized business launch service. You explain your business once, upload your assets once, and we deliver a professional, launch-ready website in about 14 days — starting at ${formatINR(BASE_PRODUCT.price)}.`,
  },
  {
    q: "How fast is onboarding?",
    a: "Onboarding is completed within 72 hours of getting started. Your build timeline only starts once onboarding is complete.",
  },
  {
    q: "How many revisions are included?",
    a: "One structured revision is included — minor copy, factual, image, colour, and layout refinements. Larger changes like new pages, new functionality, or a changed business direction require a Major Revision Pack.",
  },
  {
    q: "Do I get unlimited revisions or ongoing meetings?",
    a: "No. We don't offer unlimited revisions, daily meetings, or open-ended consulting — that's what keeps the price and timeline predictable. Communication happens over email or portal.",
  },
  {
    q: "Do you handle marketing, leads, or SEO retainers?",
    a: "No. We don't manage advertising, social media, or ongoing SEO, and we never guarantee rankings, leads, or revenue. Search Engine Ready setup — page titles, meta descriptions, sitemap, clean URLs, indexing, and analytics — is included in every launch.",
  },
  {
    q: `What is the ${CARE_PLAN.label}?`,
    a: `An optional monthly plan (${formatINR(CARE_PLAN.price)}${CARE_PLAN.cadence}) covering hosting, SSL, security, backups, monitoring, reasonable content updates, and technical support after launch.`,
  },
  {
    q: "Who makes the design decisions?",
    a: "We do. That's the point of a done-for-you launch — you don't need to art-direct every choice. You'll still review the finished site before it goes live.",
  },
  {
    q: "Can I add things later, like booking, payments, or a chatbot?",
    a: "Yes. Booking, Payment Gateway, AI Chatbot, Brand Kit, extra landing pages, priority delivery, and multilingual support are all available as add-ons — before or after your initial launch.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionWrapper id="faq">
      <SectionHeading
        eyebrow="FAQ"
        title="Questions people usually ask."
      />
      <div className="mx-auto max-w-3xl divide-y divide-linen rounded-2xl border border-linen bg-white shadow-soft">
        {FAQS.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={faq.q}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold sm:px-8"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                <span className="font-display text-base font-medium text-ink sm:text-lg">
                  {faq.q}
                </span>
                <Plus
                  aria-hidden
                  className={cn(
                    "h-5 w-5 shrink-0 text-gold-dark transition-transform duration-300",
                    isOpen && "rotate-45"
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm leading-relaxed text-stone-600 sm:px-8">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
