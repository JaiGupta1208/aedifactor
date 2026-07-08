"use client";

import { motion } from "framer-motion";
import {
  Globe,
  PenLine,
  Palette,
  Package,
  Rocket,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { BRAND, SOCIAL_PROOF_LINE } from "@/lib/constants";
import { requestDoEverything } from "@/lib/quoteLogic";
import { trackEvent } from "@/lib/analytics";

const TRUST_ITEMS = [
  "7-day build sprint",
  "Research-backed copy",
  "Premium website setup",
  "Partner referrals available",
];

const DASHBOARD_ROWS = [
  { icon: Globe, label: "Website", status: "Designed" },
  { icon: PenLine, label: "Copy", status: "Written" },
  { icon: Palette, label: "Brand", status: "Styled" },
  { icon: Package, label: "Offer", status: "Structured" },
  { icon: Rocket, label: "Launch assets", status: "Prepared" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[52rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-gold/15 via-gold-whisper to-transparent blur-3xl"
      />

      <div className="container-content relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div>
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="eyebrow mb-5"
          >
            {SOCIAL_PROOF_LINE}
          </motion.p>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-display text-4xl font-medium leading-[1.12] text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            You do the work that actually matters.{" "}
            <span className="italic text-gold-dark">
              We’ll handle the boring bit.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600"
          >
            {BRAND.subline}
          </motion.p>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-3 max-w-xl text-sm text-stone-500"
          >
            Research-backed copy, thoughtful design, and done-for-you setup for
            people who are ready to look serious online.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#quote"
              className="btn-primary"
              onClick={() =>
                trackEvent("cta_click", {
                  location: "hero",
                  label: "Get your custom quote",
                })
              }
            >
              Get your custom quote
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                trackEvent("cta_click", {
                  location: "hero",
                  label: "I don't know what I need",
                });
                requestDoEverything();
              }}
            >
              I don’t know what I need
            </button>
          </motion.div>

          <motion.ul
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 flex flex-wrap gap-x-7 gap-y-3"
          >
            {TRUST_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-stone-600"
              >
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-gold"
                />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Done-for-you build mockup */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-gold/20 via-transparent to-plum/10 blur-2xl"
          />
          <div className="card-premium relative overflow-hidden !bg-white p-0 shadow-lift">
            <div className="flex items-center justify-between border-b border-linen px-6 py-5">
              <div>
                <p className="text-[0.65rem] font-medium uppercase tracking-luxe text-stone-400">
                  aedifactor
                </p>
                <p className="mt-0.5 font-display text-lg font-medium text-ink">
                  Your build, handled
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-whisper px-3 py-1.5 text-xs font-medium text-gold-dark">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Launch-ready
              </span>
            </div>

            <ul className="divide-y divide-linen/70 px-6">
              {DASHBOARD_ROWS.map((row, i) => (
                <motion.li
                  key={row.label}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.12 }}
                  className="flex items-center justify-between py-4"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sand">
                      <row.icon className="h-4 w-4 text-charcoal" aria-hidden />
                    </span>
                    <span className="text-sm font-medium text-charcoal">
                      {row.label}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-xs text-stone-500">
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                    />
                    {row.status}
                  </span>
                </motion.li>
              ))}
            </ul>

            <div className="border-t border-linen bg-ivory/60 px-6 py-4">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>Day 7 of 7</span>
                <span className="font-medium text-gold-dark">
                  Ready to go live
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.4, delay: 1, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold-light"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
