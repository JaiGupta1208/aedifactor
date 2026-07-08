"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Minus,
  Plus,
  Sparkles,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import {
  BASE_LABEL,
  BASE_PRICE,
  DO_EVERYTHING_EVENT,
  DO_EVERYTHING_FEATURE_IDS,
  EXTRA_PAGE_PRICE,
  FEATURES,
  MAX_EXTRA_PAGES,
  calculateQuote,
  formatINR,
} from "@/lib/quoteLogic";
import { submitQuoteRequest } from "@/lib/supabase";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { BuildType, HelpLevel, QuoteContactDetails } from "@/types/lead";

const BUILD_TYPES: BuildType[] = [
  "Website for an existing business",
  "Landing page for a new idea",
  "Personal brand website",
  "Service business website",
  "Product/business launch page",
  "Not sure yet",
];

const HELP_LEVELS: HelpLevel[] = [
  "I know exactly what I need",
  "I have a rough idea",
  "I need help shaping the offer",
  "I don’t know what I need",
];

const STEP_TITLES = [
  "What are you building?",
  "How much help do you need?",
  "Choose what you want handled",
  "Your details",
];

const INITIAL_CONTACT: QuoteContactDetails = {
  name: "",
  email: "",
  whatsapp: "",
  city: "",
  businessType: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function QuoteAgent() {
  const [step, setStep] = useState(0);
  const [buildType, setBuildType] = useState<BuildType | "">("");
  const [helpLevel, setHelpLevel] = useState<HelpLevel | "">("");
  const [selected, setSelected] = useState<string[]>([]);
  const [extraPages, setExtraPages] = useState(0);
  const [contact, setContact] = useState<QuoteContactDetails>(INITIAL_CONTACT);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touchedNext, setTouchedNext] = useState(false);
  const startedRef = useRef(false);

  const quote = useMemo(
    () => calculateQuote(selected, extraPages),
    [selected, extraPages]
  );

  const doEverythingActive =
    helpLevel === "I don’t know what I need" &&
    DO_EVERYTHING_FEATURE_IDS.every((id) => selected.includes(id));

  const markStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("quote_form_started");
    }
  };

  const activateDoEverything = () => {
    markStarted();
    setBuildType((prev) => prev || "Not sure yet");
    setHelpLevel("I don’t know what I need");
    setSelected((prev) => [
      ...prev,
      ...DO_EVERYTHING_FEATURE_IDS.filter((id) => !prev.includes(id)),
    ]);
    setStep(2);
    trackEvent("cta_click", { location: "quote_builder", label: "do_everything" });
  };

  // The hero and final CTA "I don't know what I need" buttons fire this.
  useEffect(() => {
    const handler = () => activateDoEverything();
    window.addEventListener(DO_EVERYTHING_EVENT, handler);
    return () => window.removeEventListener(DO_EVERYTHING_EVENT, handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleFeature = (id: string) => {
    markStarted();
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const updateContact = <K extends keyof QuoteContactDetails>(
    key: K,
    value: string
  ) => {
    markStarted();
    setContact((c) => ({ ...c, [key]: value }));
  };

  const stepValid = (() => {
    switch (step) {
      case 0:
        return buildType !== "";
      case 1:
        return helpLevel !== "";
      case 2:
        return true;
      case 3:
        return (
          contact.name.trim().length > 1 &&
          EMAIL_RE.test(contact.email.trim()) &&
          contact.whatsapp.trim().length >= 8
        );
      default:
        return false;
    }
  })();

  const next = () => {
    setTouchedNext(true);
    if (!stepValid) return;
    setTouchedNext(false);
    setStep((s) => Math.min(s + 1, STEP_TITLES.length - 1));
  };

  const back = () => {
    setTouchedNext(false);
    setError(null);
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleSubmit = async () => {
    setTouchedNext(true);
    if (!stepValid) return;

    setSubmitting(true);
    setError(null);

    const selectedLabels = FEATURES.filter((f) => selected.includes(f.id)).map(
      (f) => f.label
    );
    if (extraPages > 0) {
      selectedLabels.push(`Extra website pages × ${extraPages}`);
    }

    const result = await submitQuoteRequest({
      name: contact.name.trim(),
      email: contact.email.trim(),
      phone: contact.whatsapp.trim(),
      city: contact.city.trim(),
      business_type: contact.businessType.trim(),
      business_stage: buildType,
      selected_needs: selectedLabels,
      budget_range: "",
      timeline: "",
      message: `Help level: ${helpLevel}\n\n${contact.message.trim()}`,
      estimated_package: doEverythingActive
        ? "Full done-for-you setup"
        : quote.customRecommended
          ? "Custom build"
          : "Standard build",
      estimated_price_range: quote.customRecommended
        ? `Custom (from ${formatINR(quote.total)})`
        : formatINR(quote.total),
      source: "website",
    });

    setSubmitting(false);

    if (result.ok) {
      trackEvent("quote_form_submitted", {
        estimated_total: quote.total,
        do_everything: doEverythingActive,
      });
      setSubmitted(true);
    } else {
      setError(result.error);
    }
  };

  if (submitted) {
    return (
      <SectionWrapper id="quote">
        <div className="card-premium mx-auto max-w-lg !bg-white p-10 text-center sm:p-14">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold-whisper">
            <CheckCircle2 className="h-8 w-8 text-gold-dark" aria-hidden />
          </div>
          <p className="eyebrow mb-3">Request received</p>
          <h2 className="font-display text-3xl font-medium text-ink">
            Your quote request has been received.
          </h2>
          <p className="mt-4 text-stone-600">
            We’ll review your details and suggest the cleanest way to get your
            business online.
          </p>
        </div>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper id="quote">
      <SectionHeading
        eyebrow="Your quote"
        title="Custom pricing based on what you actually need."
        copy="Every business is different. Start with the essentials or choose the full done-for-you setup. As you add features, your quote updates dynamically."
      />

      <div className="mx-auto grid max-w-5xl items-start gap-6 lg:grid-cols-[1fr_20rem]">
        {/* Builder */}
        <div className="card-premium !bg-white p-7 sm:p-9">
          {/* Progress */}
          <div className="mb-6">
            <div className="mb-3 flex items-center justify-between text-xs text-stone-500">
              <span className="font-medium uppercase tracking-luxe">
                Step {step + 1} of {STEP_TITLES.length}
              </span>
              <span>{STEP_TITLES[step]}</span>
            </div>
            <div className="flex gap-1.5" aria-hidden>
              {STEP_TITLES.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors duration-300",
                    i <= step ? "bg-gold" : "bg-sand"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Compact estimate — mobile only */}
          <div className="mb-6 flex items-center justify-between rounded-xl border border-gold/30 bg-gold-whisper px-4 py-3 lg:hidden">
            <span className="text-xs font-medium uppercase tracking-luxe text-gold-dark">
              Estimate
            </span>
            <motion.span
              key={quote.total}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="font-display text-lg font-semibold text-ink"
            >
              {quote.customRecommended
                ? "Custom quote"
                : formatINR(quote.total)}
            </motion.span>
          </div>

          {/* Enter-only animation: never gate the step swap on an exit
              animation, so navigation stays instant even in throttled tabs. */}
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
              {step === 0 && (
                <fieldset>
                  <legend className="field-label mb-3">
                    Pick the closest fit — we refine it together. *
                  </legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {BUILD_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={buildType === type}
                        onClick={() => {
                          markStarted();
                          setBuildType(type);
                        }}
                        className={cn(
                          "rounded-xl border px-4 py-4 text-left text-sm font-medium transition-all duration-200",
                          buildType === type
                            ? "border-charcoal bg-charcoal text-ivory"
                            : "border-linen bg-white text-charcoal hover:border-gold/50"
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              {step === 1 && (
                <fieldset>
                  <legend className="field-label mb-3">
                    Be honest — every answer is a fine place to start. *
                  </legend>
                  <div className="grid gap-3">
                    {HELP_LEVELS.map((level) => (
                      <button
                        key={level}
                        type="button"
                        aria-pressed={helpLevel === level}
                        onClick={() => {
                          markStarted();
                          setHelpLevel(level);
                        }}
                        className={cn(
                          "rounded-xl border px-4 py-4 text-left text-sm font-medium transition-all duration-200",
                          helpLevel === level
                            ? "border-charcoal bg-charcoal text-ivory"
                            : "border-linen bg-white text-charcoal hover:border-gold/50"
                        )}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              {step === 2 && (
                <div>
                  <p className="field-label mb-3">
                    Every build starts with a{" "}
                    <span className="text-gold-dark">
                      {BASE_LABEL.toLowerCase()} ({formatINR(BASE_PRICE)})
                    </span>
                    . Add what you want handled:
                  </p>

                  {/* Extra pages stepper */}
                  <div className="mb-3 flex items-center justify-between rounded-xl border border-linen bg-white px-4 py-3.5">
                    <div>
                      <p className="text-sm font-medium text-charcoal">
                        Extra website pages
                      </p>
                      <p className="text-xs text-stone-500">
                        +{formatINR(EXTRA_PAGE_PRICE)} per page
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Remove a page"
                        disabled={extraPages === 0}
                        onClick={() => {
                          markStarted();
                          setExtraPages((n) => Math.max(0, n - 1));
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-linen text-charcoal transition-colors hover:border-gold/50 disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" aria-hidden />
                      </button>
                      <span className="w-5 text-center text-sm font-semibold text-ink">
                        {extraPages}
                      </span>
                      <button
                        type="button"
                        aria-label="Add a page"
                        disabled={extraPages >= MAX_EXTRA_PAGES}
                        onClick={() => {
                          markStarted();
                          setExtraPages((n) => Math.min(MAX_EXTRA_PAGES, n + 1));
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-linen text-charcoal transition-colors hover:border-gold/50 disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                  </div>

                  {/* Feature tiles */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    {FEATURES.map((feature) => {
                      const active = selected.includes(feature.id);
                      return (
                        <button
                          key={feature.id}
                          type="button"
                          role="checkbox"
                          aria-checked={active}
                          onClick={() => toggleFeature(feature.id)}
                          className={cn(
                            "flex flex-col rounded-xl border px-4 py-3.5 text-left transition-all duration-200",
                            active
                              ? "border-gold bg-gold-whisper shadow-soft"
                              : "border-linen bg-white hover:border-gold/50"
                          )}
                        >
                          <span className="flex items-start justify-between gap-2">
                            <span className="text-sm font-medium text-charcoal">
                              {feature.label}
                            </span>
                            <span
                              className={cn(
                                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                                active
                                  ? "border-gold-dark bg-gold-dark text-white"
                                  : "border-linen bg-white"
                              )}
                              aria-hidden
                            >
                              {active && <Check className="h-3 w-3" />}
                            </span>
                          </span>
                          <span className="mt-1 text-xs leading-relaxed text-stone-500">
                            {feature.description}
                          </span>
                          <span className="mt-2 text-xs font-semibold text-gold-dark">
                            +{formatINR(feature.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Do-everything path */}
                  <div className="mt-6 rounded-2xl border border-gold/50 bg-gradient-to-br from-gold-whisper via-cream to-white p-5 text-center shadow-soft">
                    <button
                      type="button"
                      onClick={activateDoEverything}
                      className={cn(
                        "btn-primary w-full",
                        doEverythingActive && "!bg-gold-dark"
                      )}
                    >
                      <Sparkles className="h-4 w-4" aria-hidden />
                      {doEverythingActive
                        ? "Full done-for-you setup selected"
                        : "I don’t know what I want — help me do everything"}
                    </button>
                    <p className="mt-3 text-xs leading-relaxed text-stone-500">
                      Choose this if you want us to think through the
                      structure, copy, design, setup, and launch path for you.
                    </p>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="qb-name" className="field-label">
                      Your name *
                    </label>
                    <input
                      id="qb-name"
                      type="text"
                      autoComplete="name"
                      className="field-input"
                      placeholder="Priya Sharma"
                      value={contact.name}
                      onChange={(e) => updateContact("name", e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="qb-email" className="field-label">
                      Email *
                    </label>
                    <input
                      id="qb-email"
                      type="email"
                      autoComplete="email"
                      className="field-input"
                      placeholder="you@example.com"
                      value={contact.email}
                      onChange={(e) => updateContact("email", e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="qb-whatsapp" className="field-label">
                      WhatsApp number *
                    </label>
                    <input
                      id="qb-whatsapp"
                      type="tel"
                      autoComplete="tel"
                      className="field-input"
                      placeholder="+91 98XXXXXXXX"
                      value={contact.whatsapp}
                      onChange={(e) => updateContact("whatsapp", e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="qb-city" className="field-label">
                      City
                    </label>
                    <input
                      id="qb-city"
                      type="text"
                      autoComplete="address-level2"
                      className="field-input"
                      placeholder="Mumbai"
                      value={contact.city}
                      onChange={(e) => updateContact("city", e.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="qb-business" className="field-label">
                      Business type
                    </label>
                    <input
                      id="qb-business"
                      type="text"
                      className="field-input"
                      placeholder="e.g. Skincare brand, coaching, boutique, events…"
                      value={contact.businessType}
                      onChange={(e) =>
                        updateContact("businessType", e.target.value)
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="qb-message" className="field-label">
                      Tell us what you are trying to build
                    </label>
                    <textarea
                      id="qb-message"
                      rows={4}
                      className="field-input resize-none"
                      placeholder="A short note about your idea, product, or what you want the first version to achieve…"
                      value={contact.message}
                      onChange={(e) => updateContact("message", e.target.value)}
                    />
                  </div>
                </div>
              )}
          </motion.div>

          {touchedNext && !stepValid && (
            <p
              role="alert"
              className="mt-5 flex items-center gap-2 text-sm text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
              Please complete the required fields marked with * before
              continuing.
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
              {error}
            </p>
          )}

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={back}
              disabled={step === 0 || submitting}
              className={cn(
                "btn-secondary !px-5 !py-2.5",
                step === 0 && "invisible"
              )}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back
            </button>

            {step < STEP_TITLES.length - 1 ? (
              <button type="button" onClick={next} className="btn-primary">
                Continue
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    Sending…
                  </>
                ) : (
                  <>
                    Request my quote
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Live quote summary — sticky on desktop */}
        <aside className="card-premium h-fit !border-gold/30 bg-gradient-to-b from-gold-whisper to-cream p-7 lg:sticky lg:top-24">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-luxe text-gold-dark">
            <Sparkles className="h-4 w-4" aria-hidden />
            Your estimate
          </p>

          <motion.p
            key={quote.headline}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 font-display text-2xl font-semibold leading-snug text-ink"
          >
            {quote.headline}
          </motion.p>

          {doEverythingActive && (
            <p className="mt-2 inline-flex rounded-full bg-charcoal px-3 py-1 text-xs font-medium text-ivory">
              Full done-for-you setup
            </p>
          )}

          <ul className="mt-5 space-y-2 border-t border-linen pt-4">
            {quote.lineItems.map((item) => (
              <li
                key={item.label}
                className="flex items-baseline justify-between gap-3 text-xs text-stone-600"
              >
                <span>{item.label}</span>
                <span className="shrink-0 font-medium text-charcoal">
                  {formatINR(item.price)}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-t border-linen pt-4 text-xs leading-relaxed text-stone-500">
            This is an initial estimate. Final pricing depends on scope,
            timeline, custom requirements, and partner needs.
          </p>
        </aside>
      </div>
    </SectionWrapper>
  );
}
