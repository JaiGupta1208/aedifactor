"use client";

import { useMemo, useState } from "react";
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
  ADD_ONS,
  BASE_PRODUCT,
  CARE_PLAN,
  EXTRA_LANDING_PAGE_PRICE,
  MAX_EXTRA_PAGES,
  calculateOrder,
  formatINR,
} from "@/lib/quoteLogic";
import { submitQuoteRequest } from "@/lib/supabase";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { BusinessStage, QuoteContactDetails } from "@/types/lead";

const STAGES: BusinessStage[] = ["New business", "Existing business"];

const STEP_TITLES = ["Your business", "Choose your add-ons", "Your details"];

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
  const [stage, setStage] = useState<BusinessStage | "">("");
  const [businessType, setBusinessType] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [extraPages, setExtraPages] = useState(0);
  const [carePlan, setCarePlan] = useState(false);
  const [contact, setContact] = useState<QuoteContactDetails>(INITIAL_CONTACT);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touchedNext, setTouchedNext] = useState(false);
  const [started, setStarted] = useState(false);

  const order = useMemo(
    () => calculateOrder(selected, extraPages, carePlan),
    [selected, extraPages, carePlan]
  );

  const markStarted = () => {
    if (!started) {
      setStarted(true);
      trackEvent("quote_form_started");
    }
  };

  const toggleAddon = (id: string) => {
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
        return stage !== "" && businessType.trim().length > 1;
      case 1:
        return true;
      case 2:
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

    const selectedLabels = ADD_ONS.filter((a) => selected.includes(a.id)).map(
      (a) => a.label
    );
    if (extraPages > 0) {
      selectedLabels.push(`Extra landing pages × ${extraPages}`);
    }
    if (carePlan) {
      selectedLabels.push(CARE_PLAN.label);
    }

    const result = await submitQuoteRequest({
      name: contact.name.trim(),
      email: contact.email.trim(),
      phone: contact.whatsapp.trim(),
      city: contact.city.trim(),
      business_type: businessType.trim(),
      business_stage: stage,
      selected_needs: selectedLabels,
      budget_range: "",
      timeline: BASE_PRODUCT.timeline,
      message: contact.message.trim(),
      estimated_package: BASE_PRODUCT.label,
      estimated_price_range: order.requiresCustomQuote
        ? `From ${formatINR(order.total)} + custom quote`
        : formatINR(order.total),
      source: "website",
    });

    setSubmitting(false);

    if (result.ok) {
      trackEvent("quote_form_submitted", {
        estimated_total: order.total,
        care_plan: carePlan,
      });
      setSubmitted(true);
    } else {
      setError(result.error);
    }
  };

  if (submitted) {
    return (
      <SectionWrapper id="start">
        <div className="card-premium mx-auto max-w-lg !bg-white p-10 text-center sm:p-14">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold-whisper">
            <CheckCircle2 className="h-8 w-8 text-gold-dark" aria-hidden />
          </div>
          <p className="eyebrow mb-3">Request received</p>
          <h2 className="font-display text-3xl font-medium text-ink">
            Your launch request has been received.
          </h2>
          <p className="mt-4 text-stone-600">
            We’ll review your details and follow up with onboarding within 72
            hours.
          </p>
        </div>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper id="start">
      <SectionHeading
        eyebrow="Start your launch"
        title={`${BASE_PRODUCT.label} — ${formatINR(BASE_PRODUCT.price)}`}
        copy={`Tell us about your business, choose any add-ons, and we'll follow up to begin onboarding. Your ${BASE_PRODUCT.timeline} timeline starts once onboarding is complete.`}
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
              key={order.total}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="font-display text-lg font-semibold text-ink"
            >
              {formatINR(order.total)}
            </motion.span>
          </div>

          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {step === 0 && (
              <div className="grid gap-5">
                <fieldset>
                  <legend className="field-label mb-3">
                    Is this a new or existing business? *
                  </legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {STAGES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={stage === s}
                        onClick={() => {
                          markStarted();
                          setStage(s);
                        }}
                        className={cn(
                          "rounded-xl border px-4 py-4 text-left text-sm font-medium transition-all duration-200",
                          stage === s
                            ? "border-charcoal bg-charcoal text-ivory"
                            : "border-linen bg-white text-charcoal hover:border-gold/50"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="qb-business-type" className="field-label">
                    What does your business do? *
                  </label>
                  <input
                    id="qb-business-type"
                    type="text"
                    className="field-input"
                    placeholder="e.g. Skincare brand, coaching, boutique, events…"
                    value={businessType}
                    onChange={(e) => {
                      markStarted();
                      setBusinessType(e.target.value);
                    }}
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <p className="field-label mb-3">
                  <span className="text-gold-dark">{BASE_PRODUCT.label}</span>{" "}
                  ({formatINR(BASE_PRODUCT.price)}) is included by default.
                  Add anything else you need:
                </p>

                {/* Extra pages stepper */}
                <div className="mb-3 flex items-center justify-between rounded-xl border border-linen bg-white px-4 py-3.5">
                  <div>
                    <p className="text-sm font-medium text-charcoal">
                      Extra landing pages
                    </p>
                    <p className="text-xs text-stone-500">
                      +{formatINR(EXTRA_LANDING_PAGE_PRICE)} per page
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

                {/* Add-on tiles */}
                <div className="grid gap-3 sm:grid-cols-2">
                  {ADD_ONS.map((addOn) => {
                    const active = selected.includes(addOn.id);
                    return (
                      <button
                        key={addOn.id}
                        type="button"
                        role="checkbox"
                        aria-checked={active}
                        onClick={() => toggleAddon(addOn.id)}
                        className={cn(
                          "flex flex-col rounded-xl border px-4 py-3.5 text-left transition-all duration-200",
                          active
                            ? "border-gold bg-gold-whisper shadow-soft"
                            : "border-linen bg-white hover:border-gold/50"
                        )}
                      >
                        <span className="flex items-start justify-between gap-2">
                          <span className="text-sm font-medium text-charcoal">
                            {addOn.label}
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
                          {addOn.purpose}
                        </span>
                        <span className="mt-2 text-xs font-semibold text-gold-dark">
                          {addOn.price === null
                            ? "Priced on request"
                            : `+${formatINR(addOn.price)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Care Plan */}
                <div className="mt-6 rounded-2xl border border-gold/50 bg-gradient-to-br from-gold-whisper via-cream to-white p-5">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={carePlan}
                    onClick={() => {
                      markStarted();
                      setCarePlan((v) => !v);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-200",
                      carePlan
                        ? "border-gold-dark bg-white shadow-soft"
                        : "border-transparent bg-white/60 hover:border-gold/40"
                    )}
                  >
                    <span>
                      <span className="flex items-center gap-2 text-sm font-medium text-charcoal">
                        <Sparkles className="h-4 w-4 text-gold-dark" aria-hidden />
                        {CARE_PLAN.label}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-stone-500">
                        {CARE_PLAN.includes.join(", ")}.
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="text-sm font-semibold text-gold-dark">
                        {formatINR(CARE_PLAN.price)}
                        {CARE_PLAN.cadence}
                      </span>
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-full border transition-colors",
                          carePlan
                            ? "border-gold-dark bg-gold-dark text-white"
                            : "border-linen bg-white"
                        )}
                        aria-hidden
                      >
                        {carePlan && <Check className="h-3 w-3" />}
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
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
                  <label htmlFor="qb-message" className="field-label">
                    Anything else we should know?
                  </label>
                  <textarea
                    id="qb-message"
                    rows={4}
                    className="field-input resize-none"
                    placeholder="A short note about your business, assets, or what you want the site to achieve…"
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
                    Request my launch
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Live order summary — sticky on desktop */}
        <aside className="card-premium h-fit !border-gold/30 bg-gradient-to-b from-gold-whisper to-cream p-7 lg:sticky lg:top-24">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-luxe text-gold-dark">
            <Sparkles className="h-4 w-4" aria-hidden />
            Your estimate
          </p>

          <motion.p
            key={order.headline}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 font-display text-2xl font-semibold leading-snug text-ink"
          >
            {order.headline}
          </motion.p>

          <ul className="mt-5 space-y-2 border-t border-linen pt-4">
            {order.lineItems.map((item) => (
              <li
                key={item.label}
                className="flex items-baseline justify-between gap-3 text-xs text-stone-600"
              >
                <span>{item.label}</span>
                <span className="shrink-0 font-medium text-charcoal">
                  {item.price === null ? "On request" : formatINR(item.price)}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-t border-linen pt-4 text-xs leading-relaxed text-stone-500">
            This is an initial estimate. Final pricing depends on scope,
            timeline, and any custom requirements.
          </p>
        </aside>
      </div>
    </SectionWrapper>
  );
}
