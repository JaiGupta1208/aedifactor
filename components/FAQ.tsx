"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Do I need to know exactly what I want?",
    a: "No. Many clients come in with a rough idea. The quote process helps us understand whether you need only a simple website or a full done-for-you setup.",
  },
  {
    q: "What does custom pricing mean?",
    a: "Your quote depends on what you want handled: number of pages, copywriting, brand direction, offer structure, booking/contact setup, launch materials, timeline, and custom requirements.",
  },
  {
    q: "Can you build everything in one week?",
    a: "Clearly scoped websites and launch-ready pages can usually be completed in one focused week. Larger or more custom builds may need more time.",
  },
  {
    q: "Do you only make websites?",
    a: "No. The website is usually the visible part, but we also help with structure, copy, brand direction, contact setup, and the small details needed to make the business feel ready.",
  },
  {
    q: "Can you help if I only have an idea?",
    a: "Yes. If you are not sure what you need, choose the “I don’t know what I want — help me do everything” option in the quote builder.",
  },
  {
    q: "Do you handle marketing or leads?",
    a: "We do not promise leads or run performance marketing as a core service. We help you create the online presence and launch assets needed to look credible and start sharing your business. For specialized needs, we can refer you to partners.",
  },
  {
    q: "Can you connect WhatsApp or booking links?",
    a: "Yes. We can add simple contact paths like WhatsApp buttons, email, forms, or booking links depending on what your business needs.",
  },
  {
    q: "Do you work with existing businesses?",
    a: "Yes. We can help refresh, reposition, or rebuild an existing business presence so it looks clearer and more premium.",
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
