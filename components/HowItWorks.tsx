"use client";

import { ArrowRight } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { trackEvent } from "@/lib/analytics";

const TIMELINE = [
  {
    day: "Day 1",
    title: "Understand",
    copy: "We learn what you are building, who it is for, what you want people to do, and what needs to go live first.",
  },
  {
    day: "Day 2",
    title: "Structure",
    copy: "We shape your offer, pages, messaging, and site structure so the business feels clear.",
  },
  {
    day: "Days 3–4",
    title: "Build",
    copy: "We design and develop your website or landing page with premium visuals and research-backed copy.",
  },
  {
    day: "Day 5",
    title: "Setup",
    copy: "We connect the basic contact paths, booking links, WhatsApp buttons, forms, and launch essentials.",
  },
  {
    day: "Day 6",
    title: "Refine",
    copy: "You review the site and we polish the copy, design, layout, and details.",
  },
  {
    day: "Day 7",
    title: "Launch",
    copy: "Your polished online presence goes live, with a simple handover so you know what you have.",
  },
];

export default function HowItWorks() {
  return (
    <SectionWrapper id="how-it-works">
      <SectionHeading
        eyebrow="How it works"
        title="One focused week. Everything handled."
        copy="From idea to launch-ready in one focused week — a clear plan for every day."
      />

      <ol className="relative mx-auto max-w-3xl">
        {TIMELINE.map((step, i) => (
          <li key={step.day} className="relative flex gap-6 pb-10 last:pb-0 sm:gap-8">
            {/* Rail */}
            <div className="flex flex-col items-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold-whisper font-display text-sm font-semibold text-gold-dark">
                {i + 1}
              </span>
              {i < TIMELINE.length - 1 && (
                <span aria-hidden className="mt-2 w-px flex-1 bg-linen" />
              )}
            </div>

            <div className="pb-2 pt-1.5">
              <p className="text-xs font-medium uppercase tracking-luxe text-stone-400">
                {step.day}
              </p>
              <h3 className="mt-1 font-display text-xl font-medium text-ink">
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
          href="#quote"
          className="btn-primary"
          onClick={() =>
            trackEvent("cta_click", {
              location: "how_it_works",
              label: "Get your custom quote",
            })
          }
        >
          Get your custom quote
          <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </SectionWrapper>
  );
}
