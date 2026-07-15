import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { BRAND, CONTACT } from "@/lib/constants";

const FOOTER_LINKS = [
  { label: "What's included", href: "#included" },
  { label: "Pricing", href: "#pricing" },
  { label: "Start your launch", href: "#start" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="border-t border-linen bg-cream">
      <div className="container-content flex flex-col items-center gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="text-center sm:text-left">
          <Link
            href="/"
            className="font-display text-xl font-semibold tracking-tight text-ink"
          >
            {BRAND.name}
            <span className="text-gold">.</span>
          </Link>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-stone-500">
            Aedifactor Launch™ — a done-for-you business launch service.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-x-6 gap-y-2"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs text-stone-500 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col items-center gap-2 sm:items-end">
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex items-center gap-2 text-xs text-stone-500 transition-colors hover:text-ink"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden />
            {CONTACT.email}
          </a>
          <p className="flex items-center gap-2 text-xs text-stone-500">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden />
            WhatsApp: {CONTACT.whatsapp}
          </p>
        </div>
      </div>

      <div className="border-t border-linen/70">
        <div className="container-content flex flex-col items-center gap-2 py-5 text-center text-[0.7rem] text-stone-400 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p>We don’t build websites. We launch businesses.</p>
        </div>
      </div>
    </footer>
  );
}
