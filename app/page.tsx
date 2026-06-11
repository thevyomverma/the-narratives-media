import Link from "next/link";
import { ArrowRight, Target, Eye } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import SectionHeading from "@/components/SectionHeading";
import Counter from "@/components/Counter";
import WorkflowTimeline from "@/components/WorkflowTimeline";
import DashboardPreview from "@/components/DashboardPreview";
import CtaBanner from "@/components/CtaBanner";
import ContactForm from "@/components/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import {
  ServiceCard,
  SolutionCard,
  CaseStudyCard,
  TestimonialCard,
  InsightCard,
  PlatformCard,
} from "@/components/cards";
import {
  stats,
  trustBar,
  services,
  platforms,
  solutions,
  whyUs,
  caseStudies,
  industries,
  testimonials,
  insights,
} from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* ---------- Trust bar ---------- */}
      <section aria-label="Key capabilities" className="border-y border-white/10 bg-navy-900">
        <div className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:grid-cols-3 lg:grid-cols-5">
          {trustBar.map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-2xl font-bold text-gold-400 sm:text-3xl">{item.value}</p>
              <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-widest text-white/55">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Animated stats ---------- */}
      <section className="bg-mist py-20 sm:py-24" aria-label="Company statistics">
        <div className="container-x">
          <SectionHeading
            eyebrow="Impact in Numbers"
            title="Influence, Measured"
            description="Every campaign we run is built on verified data — from creator selection to final reach reporting."
          />
          <Stagger className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {stats.map((s) => (
              <StaggerItem key={s.label}>
                <div className="card-premium flex h-full flex-col items-center p-6 text-center">
                  <Counter
                    value={s.value}
                    suffix={s.suffix}
                    className="font-display text-3xl font-bold text-navy-900 sm:text-4xl"
                  />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-navy-500">
                    {s.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section className="py-20 sm:py-28" aria-labelledby="about-heading">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Who We Are</p>
            <h2 id="about-heading" className="h-display mt-4 text-navy-900">
              A Strategic Communication Company Built for the Digital Age
            </h2>
            <p className="mt-6 text-base leading-relaxed text-navy-600">
              The Narratives Media is a strategic communication and influencer
              marketing company helping governments, public institutions,
              enterprises and organizations build impactful digital narratives.
            </p>
            <p className="mt-4 text-base leading-relaxed text-navy-600">
              We combine communication strategy, influencer ecosystems, content
              production, data analytics and campaign execution to help our
              clients reach audiences at scale.
            </p>
            <Link href="/about" className="btn-outline-dark mt-8">
              Learn More About Us
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
          <div className="grid gap-6">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-2xl bg-navy-950 p-8 shadow-premium">
                <div className="pointer-events-none absolute inset-0 bg-hero-grid [background-size:24px_24px]" aria-hidden />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400">
                  <Target className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="relative mt-4 font-display text-xl text-white">Our Mission</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-white/70">
                  To create meaningful digital influence through strategic communication.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="card-premium p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <Eye className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-xl text-navy-900">Our Vision</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">
                  To become India&apos;s most trusted narrative-building and audience engagement company.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="bg-mist py-20 sm:py-28" aria-labelledby="services-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="What We Do"
            title="Communication Services Engineered for Impact"
            description="From influencer ecosystems to crisis response — a complete portfolio of strategic communication capabilities under one roof."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <StaggerItem key={service.slug} className="h-full">
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12 text-center">
            <Link href="/services" className="btn-outline-dark">
              View All 12 Services
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Platform expertise ---------- */}
      <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-28" aria-labelledby="platforms-heading">
        <div className="pointer-events-none absolute inset-0 bg-hero-grid [background-size:28px_28px]" aria-hidden />
        <div className="container-x relative">
          <SectionHeading
            dark
            eyebrow="Platform Expertise"
            title="Mastery Across Every Platform That Matters in India"
            description="Dedicated strategy, creator networks, content distribution and analytics capability on each major platform."
          />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {platforms.map((p) => (
              <StaggerItem key={p.name} className="h-full">
                <PlatformCard platform={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- Solutions ---------- */}
      <section className="relative overflow-hidden bg-navy-900 py-20 sm:py-28" aria-labelledby="solutions-heading">
        <div
          className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
          aria-hidden
        />
        <div className="container-x relative">
          <SectionHeading
            dark
            eyebrow="Solutions"
            title="End-to-End Communication Solutions"
            description="Purpose-built programs for the missions that matter most to our clients."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s) => (
              <StaggerItem key={s.slug} className="h-full">
                <SolutionCard solution={s} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- Why choose us ---------- */}
      <section className="py-20 sm:py-28" aria-labelledby="why-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Us"
            title="Why Organizations Choose The Narratives Media"
            description="The discipline of a consulting firm. The creativity of a media company. The accountability of a technology platform."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map(({ title, description, icon: Icon }) => (
              <StaggerItem key={title} className="h-full">
                <div className="card-premium group flex h-full gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-950">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy-900">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-600">{description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- Workflow ---------- */}
      <section className="bg-mist py-20 sm:py-28" aria-labelledby="workflow-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="How We Work"
            title="A Disciplined Campaign Workflow"
            description="Eight phases. One accountable team. Every campaign moves through the same rigorous operating system."
          />
          <div className="mt-16">
            <WorkflowTimeline />
          </div>
        </div>
      </section>

      {/* ---------- Dashboard ---------- */}
      <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-28" aria-labelledby="dashboard-heading">
        <div className="pointer-events-none absolute inset-0 bg-hero-grid [background-size:28px_28px]" aria-hidden />
        <div
          className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
          aria-hidden
        />
        <div className="container-x relative">
          <SectionHeading
            dark
            eyebrow="Technology"
            title="The Narratives Campaign OS"
            description="Our proprietary operations platform gives clients real-time visibility into every creator, deliverable, rupee and result."
          />
          <div className="mt-14">
            <DashboardPreview />
          </div>
        </div>
      </section>

      {/* ---------- Case studies ---------- */}
      <section className="py-20 sm:py-28" aria-labelledby="case-studies-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Work"
            title="Campaigns That Moved the Needle"
            description="Representative engagements across government, tourism and enterprise mandates."
          />
          <Stagger className="mt-14 grid gap-8 lg:grid-cols-2">
            {caseStudies.slice(0, 2).map((study) => (
              <StaggerItem key={study.slug} className="h-full">
                <CaseStudyCard study={study} />
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12 text-center">
            <Link href="/case-studies" className="btn-outline-dark">
              Explore All Case Studies
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Industries ---------- */}
      <section className="bg-mist py-20 sm:py-28" aria-labelledby="industries-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Industries Served"
            title="Deep Sector Understanding"
            description="Communication built on real knowledge of how each sector's audiences think, talk and decide."
          />
          <Stagger className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {industries.map(({ title, icon: Icon }) => (
              <StaggerItem key={title}>
                <div className="card-premium group flex items-center gap-3 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-950">
                    <Icon className="h-[18px] w-[18px]" aria-hidden />
                  </span>
                  <span className="text-sm font-semibold text-navy-800">{title}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="py-20 sm:py-28" aria-labelledby="testimonials-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Client Voices"
            title="Trusted by Institutions That Cannot Afford to Get It Wrong"
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <StaggerItem key={t.organization} className="h-full">
                <TestimonialCard testimonial={t} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- Insights ---------- */}
      <section className="bg-mist py-20 sm:py-28" aria-labelledby="insights-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Insights"
            title="Thinking That Shapes the Industry"
            description="Perspectives on influence, communication and the evolving digital public square."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {insights.slice(0, 3).map((insight) => (
              <StaggerItem key={insight.slug} className="h-full">
                <InsightCard insight={insight} />
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12 text-center">
            <Link href="/insights" className="btn-outline-dark">
              View All Insights
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section className="py-20 sm:py-28" aria-labelledby="contact-heading">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Get In Touch</p>
            <h2 id="contact-heading" className="h-display mt-4 text-navy-900">
              Let&apos;s Build Your Next Narrative
            </h2>
            <p className="mt-6 text-base leading-relaxed text-navy-600">
              Whether you are a government department planning a citizen
              outreach program, a tourism board preparing the next season, or a
              brand entering a new market — our strategists are ready.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Response within one business day",
                "Senior strategist on the first call",
                "Confidential, no-obligation consultation",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-navy-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
