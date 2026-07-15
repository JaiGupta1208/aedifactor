"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Globe,
  ShieldCheck,
  Mail,
  Search,
  Rocket,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { BRAND, SOCIAL_PROOF_LINE } from "@/lib/constants";
import { BASE_PRODUCT, formatINR } from "@/lib/quoteLogic";
import { trackEvent } from "@/lib/analytics";

const TRUST_ITEMS = [
  `Launch-ready in ${BASE_PRODUCT.timeline}`,
  "One core product, done properly",
  "Managed hosting, domain & SSL included",
  `Starts at ${formatINR(BASE_PRODUCT.price)}`,
];

const DASHBOARD_ROWS = [
  { icon: Globe, label: "Website", status: "Designed" },
  { icon: Search, label: "Search Engine Ready", status: "Configured" },
  { icon: ShieldCheck, label: "SSL & hosting", status: "Managed" },
  { icon: Mail, label: "Business email", status: "Set up" },
  { icon: Rocket, label: "Launch", status: "Prepared" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked scrub: as the hero scrolls out, copy and card drift apart
  // at different speeds (parallax) and gently fade.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  const copyY = useTransform(smooth, [0, 1], [0, 120]);
  const copyOpacity = useTransform(smooth, [0, 0.7], [1, 0]);
  const cardY = useTransform(smooth, [0, 1], [0, -80]);
  const cardRotate = useTransform(smooth, [0, 1], [0, -4]);
  const glowY = useTransform(smooth, [0, 1], [0, 200]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40"
    >
      {/* Ambient glow — drifts on scroll */}
      <motion.div
        aria-hidden
        style={{ y: glowY }}
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[52rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-gold/15 via-gold-whisper to-transparent blur-3xl"
      />

      {/* Floating decorative orbs */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -24, 0], x: [0, 12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[12%] top-24 h-40 w-40 rounded-full bg-gold/10 blur-2xl"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-10 left-[6%] h-52 w-52 rounded-full bg-plum/[0.07] blur-3xl"
      />

      <div className="container-content relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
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
            We don’t build websites.{" "}
            <span className="italic text-gold-dark">
              We launch businesses.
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
            You explain your business once. We make the design decisions,
            build it properly, and launch it — one focused product, no
            open-ended scope.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#start"
              className="btn-primary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              onClick={() =>
                trackEvent("cta_click", {
                  location: "hero",
                  label: "Start your launch",
                })
              }
            >
              Start your launch
              <ArrowRight className="h-4 w-4" aria-hidden />
            </motion.a>
            <motion.a
              href="#included"
              className="btn-secondary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              onClick={() =>
                trackEvent("cta_click", {
                  location: "hero",
                  label: "See what's included",
                })
              }
            >
              See what’s included
            </motion.a>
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
        </motion.div>

        {/* Launch mockup — parallax on scroll + perpetual gentle float */}
        <motion.div
          style={{ y: cardY, rotate: cardRotate }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div
                aria-hidden
                className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-gold/20 via-transparent to-plum/10 blur-2xl"
              />
              {/* Glass card */}
              <div className="relative overflow-hidden rounded-2xl border border-white/60 bg-white/70 p-0 shadow-lift backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-linen px-6 py-5">
                  <div>
                    <p className="text-[0.65rem] font-medium uppercase tracking-luxe text-stone-400">
                      aedifactor
                    </p>
                    <p className="mt-0.5 font-display text-lg font-medium text-ink">
                      {BASE_PRODUCT.label}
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
                          <row.icon
                            className="h-4 w-4 text-charcoal"
                            aria-hidden
                          />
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
                    <span>Timeline</span>
                    <span className="font-medium text-gold-dark">
                      {BASE_PRODUCT.timeline} from onboarding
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
