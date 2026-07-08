import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank you | aedifactor",
  description:
    "We received your quote request. aedifactor will review your details and suggest the cleanest way to get your business online.",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-5">
      <div className="card-premium max-w-lg p-10 text-center sm:p-14">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold-whisper">
          <CheckCircle2 className="h-8 w-8 text-gold-dark" aria-hidden />
        </div>
        <p className="eyebrow mb-3">Request received</p>
        <h1 className="font-display text-3xl font-medium text-ink sm:text-4xl">
          Thank you. Your launch just moved closer.
        </h1>
        <p className="mt-4 text-stone-600">
          We’ll review your details and suggest the cleanest way to get your
          business online — usually within one working day. Keep an eye on
          your WhatsApp and email.
        </p>
        <Link
          href="/"
          className="btn-secondary mt-8 inline-flex"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to aedifactor
        </Link>
      </div>
    </main>
  );
}
