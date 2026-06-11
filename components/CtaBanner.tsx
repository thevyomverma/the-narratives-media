import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export default function CtaBanner({
  title = "Let's Build Your Next Narrative",
  description = "Speak with a senior strategist about your communication objectives. We respond within one business day.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-hero-grid [background-size:28px_28px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-500/15 blur-3xl"
        aria-hidden
      />
      <Reveal className="container-x relative text-center">
        <h2 className="h-display mx-auto max-w-2xl text-white">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-white/70">{description}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/contact" className="btn-primary">
            Schedule Consultation
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/case-studies" className="btn-secondary">
            View Our Work
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
