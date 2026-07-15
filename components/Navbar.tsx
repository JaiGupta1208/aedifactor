"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, BRAND } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCta = () => {
    trackEvent("cta_click", { location: "navbar", label: "Start your launch" });
    setOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/50 bg-ivory/60 shadow-soft backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav
        className="container-content flex h-[4.5rem] items-center justify-between"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="font-display text-2xl font-semibold tracking-tight text-ink"
        >
          {BRAND.name}
          <span className="text-gold">.</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-stone-600 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a href="#start" onClick={handleCta} className="btn-primary !px-6 !py-2.5">
            Start your launch
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-linen text-charcoal lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-b border-linen bg-ivory/95 backdrop-blur-md lg:hidden"
          >
            <div className="container-content flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm text-stone-700 transition-colors hover:bg-sand hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#start"
                onClick={handleCta}
                className="btn-primary mt-3 w-full"
              >
                Start your launch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
