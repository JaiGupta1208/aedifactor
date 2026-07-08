"use client";

import {
  Clapperboard,
  Briefcase,
  Gem,
  GraduationCap,
  Store,
  UserRound,
  ShoppingBag,
  Lightbulb,
} from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import PremiumCard from "./PremiumCard";

const PERSONAS = [
  { icon: Clapperboard, label: "Creators launching paid products" },
  { icon: Briefcase, label: "Service providers and consultants" },
  { icon: Gem, label: "Boutique brands" },
  { icon: GraduationCap, label: "Coaches and educators" },
  { icon: Store, label: "Local businesses" },
  { icon: UserRound, label: "Personal brands" },
  { icon: ShoppingBag, label: "Homegrown product businesses" },
  { icon: Lightbulb, label: "Anyone with a business idea that needs a real first version" },
];

export default function WhoItsFor() {
  return (
    <SectionWrapper className="bg-cream">
      <SectionHeading
        eyebrow="Who it's for"
        title="For anyone ready to stop waiting and start looking serious."
        copy="For the people ready to begin — whatever you sell, wherever you are starting from."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PERSONAS.map((persona) => (
          <PremiumCard
            key={persona.label}
            className="flex items-center gap-4 !bg-white !p-5"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand">
              <persona.icon className="h-5 w-5 text-charcoal" aria-hidden />
            </span>
            <p className="text-sm font-medium leading-snug text-charcoal">
              {persona.label}
            </p>
          </PremiumCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
