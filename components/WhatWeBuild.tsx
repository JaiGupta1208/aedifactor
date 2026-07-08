"use client";

import {
  Monitor,
  PenLine,
  Package,
  Palette,
  CalendarCheck,
  FileStack,
  Handshake,
  Wand2,
} from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import PremiumCard from "./PremiumCard";

const DELIVERABLES = [
  {
    icon: Monitor,
    title: "Premium website or landing page",
    copy: "A clean, mobile-first site that makes your business feel real, credible, and ready.",
  },
  {
    icon: PenLine,
    title: "Research-backed copywriting",
    copy: "Messaging built around your customer, their motivations, and the psychology behind why people buy.",
  },
  {
    icon: Package,
    title: "Offer and product structure",
    copy: "We help package what you sell so people understand what it is, who it is for, and why it matters.",
  },
  {
    icon: Palette,
    title: "Brand direction",
    copy: "Visual direction, tone, layout, and design choices that make your business feel premium.",
  },
  {
    icon: CalendarCheck,
    title: "Booking and contact setup",
    copy: "Clear call-to-action flows through WhatsApp, email, booking links, or forms.",
  },
  {
    icon: FileStack,
    title: "Launch-ready pages",
    copy: "Home, about, services, product, contact, or any key page needed to go live.",
  },
  {
    icon: Handshake,
    title: "Partner referrals",
    copy: "For needs outside our scope, we can point you to trusted partners when relevant.",
  },
  {
    icon: Wand2,
    title: "Done-for-you setup",
    copy: "We take care of the small decisions and technical details so you do not have to.",
  },
];

export default function WhatWeBuild() {
  return (
    <SectionWrapper id="what-we-handle">
      <SectionHeading
        eyebrow="What we handle"
        title="What we handle for you"
        copy="Most people do not need another website. They need someone to turn their messy business idea into something real, beautiful, and ready to show the world."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {DELIVERABLES.map((item) => (
          <PremiumCard key={item.title}>
            <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gold-whisper">
              <item.icon className="h-5 w-5 text-gold-dark" aria-hidden />
            </span>
            <h3 className="font-display text-lg font-medium leading-snug text-ink">
              {item.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
              {item.copy}
            </p>
          </PremiumCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
