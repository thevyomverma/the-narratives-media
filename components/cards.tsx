import Link from "next/link";
import { ArrowRight, CheckCircle2, Quote, CalendarDays, Clock } from "lucide-react";
import type { Service, Solution, CaseStudy } from "@/lib/data";
import { platformPillars } from "@/lib/data";

/* ---------------- Service card ---------------- */
export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="card-premium group flex h-full flex-col p-7">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-950">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-xl text-navy-900">{service.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-600">{service.description}</p>
      <ul className="mt-5 space-y-2">
        {service.benefits.map((b) => (
          <li key={b} className="flex items-start gap-2 text-[13px] text-navy-700">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-500" aria-hidden />
            {b}
          </li>
        ))}
      </ul>
      <Link
        href="/contact"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors duration-300 group-hover:text-gold-600"
        aria-label={`Learn more about ${service.title}`}
      >
        Learn More
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </Link>
    </article>
  );
}

/* ---------------- Solution card ---------------- */
export function SolutionCard({ solution }: { solution: Solution }) {
  const Icon = solution.icon;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400/50 hover:bg-white/[0.08]">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-xl text-white">{solution.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">{solution.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {solution.outcomes.map((o) => (
          <li
            key={o}
            className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-white/75"
          >
            {o}
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ---------------- Case study card ---------------- */
export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="card-premium group flex h-full flex-col overflow-hidden">
      <div className="relative bg-navy-950 p-7">
        <div className="pointer-events-none absolute inset-0 bg-hero-grid [background-size:22px_22px]" aria-hidden />
        <span className="relative inline-flex rounded-full border border-gold-500/40 bg-gold-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
          {study.sector}
        </span>
        <h3 className="relative mt-4 font-display text-xl leading-snug text-white">{study.title}</h3>
        <div className="relative mt-5 flex gap-8">
          <div>
            <p className="text-2xl font-bold text-gold-400">{study.reach}</p>
            <p className="text-[10px] uppercase tracking-widest text-white/55">Total Reach</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{study.engagement.split(" ")[0]}</p>
            <p className="text-[10px] uppercase tracking-widest text-white/55">Engagement</p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-7">
        <Detail label="Objective" value={study.objective} />
        <Detail label="Strategy" value={study.strategy} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Detail label="Platforms" value={study.platforms.join(" · ")} />
          <Detail label="Deliverables" value={study.deliverables} />
        </div>
        <div className="mt-auto rounded-xl bg-mist p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gold-600">Outcome</p>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-navy-800">{study.outcome}</p>
        </div>
      </div>
    </article>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-navy-400">{label}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-navy-700">{value}</p>
    </div>
  );
}

/* ---------------- Testimonial card ---------------- */
export function TestimonialCard({
  testimonial,
}: {
  testimonial: {
    organization: string;
    representative: string;
    campaignType: string;
    feedback: string;
  };
}) {
  return (
    <figure className="card-premium flex h-full flex-col p-7">
      <Quote className="h-8 w-8 text-gold-500/60" aria-hidden />
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy-700">
        “{testimonial.feedback}”
      </blockquote>
      <figcaption className="mt-6 border-t border-navy-100 pt-5">
        <p className="text-sm font-bold text-navy-900">{testimonial.organization}</p>
        <p className="mt-0.5 text-xs text-navy-500">{testimonial.representative}</p>
        <p className="mt-2 inline-flex rounded-full bg-navy-50 px-3 py-1 text-[11px] font-semibold text-navy-600">
          {testimonial.campaignType}
        </p>
      </figcaption>
    </figure>
  );
}

/* ---------------- Insight card ---------------- */
export function InsightCard({
  insight,
}: {
  insight: {
    category: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
  };
}) {
  return (
    <article className="card-premium group flex h-full flex-col overflow-hidden">
      <div className="flex h-36 items-end bg-gradient-to-br from-navy-900 via-navy-800 to-navy-600 p-6">
        <span className="rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
          {insight.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg leading-snug text-navy-900 transition-colors duration-300 group-hover:text-gold-600">
          {insight.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-600">{insight.excerpt}</p>
        <div className="mt-5 flex items-center gap-4 text-xs text-navy-400">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden />
            {insight.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {insight.readTime}
          </span>
        </div>
      </div>
    </article>
  );
}

/* ---------------- Platform card ---------------- */
export function PlatformCard({
  platform,
}: {
  platform: { name: string; handle: string; reach: string };
}) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/50">
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gold-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-0"
        aria-hidden
      />
      <h3 className="font-display text-lg text-white">{platform.name}</h3>
      <p className="mt-1 text-xs font-medium text-gold-400">{platform.handle}</p>
      <p className="mt-3 text-[13px] leading-relaxed text-white/60">{platform.reach}</p>
      <ul className="mt-5 grid grid-cols-2 gap-1.5">
        {platformPillars.map((p) => (
          <li
            key={p}
            className="rounded-md bg-white/[0.06] px-2 py-1.5 text-center text-[10px] font-semibold uppercase tracking-wide text-white/70"
          >
            {p}
          </li>
        ))}
      </ul>
    </article>
  );
}
