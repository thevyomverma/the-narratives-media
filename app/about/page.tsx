import type { Metadata } from "next";
import { Target, Eye, Scale, Lock, LineChart, HeartHandshake } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import Counter from "@/components/Counter";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The Narratives Media is a strategic communication and influencer marketing company helping governments, public institutions, enterprises and organizations build impactful digital narratives.",
};

const values = [
  {
    icon: Scale,
    title: "Integrity First",
    description:
      "We operate with complete transparency on spend, deliverables and outcomes — especially on public-sector mandates where accountability is non-negotiable.",
  },
  {
    icon: Lock,
    title: "Confidentiality",
    description:
      "Client strategies, data and communications are protected by strict internal protocols and contractual safeguards.",
  },
  {
    icon: LineChart,
    title: "Measurable Impact",
    description:
      "We commit to outcomes, not activity. Every engagement is built around metrics that matter to the client's mission.",
  },
  {
    icon: HeartHandshake,
    title: "Long-Term Partnership",
    description:
      "Narratives compound over time. We build durable relationships and strategies designed for years, not news cycles.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="The Strategy Firm Behind India's Most Ambitious Digital Narratives"
        description="The Narratives Media is a strategic communication and influencer marketing company helping governments, public institutions, enterprises and organizations build impactful digital narratives."
      />

      {/* Story */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Our Story</p>
            <h2 className="h-display mt-4 text-navy-900">
              Where Consulting Discipline Meets Creator Energy
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="space-y-5 text-base leading-relaxed text-navy-600">
              <p>
                The Narratives Media was founded on a simple observation: the
                organizations with the most important stories to tell —
                governments, public institutions, mission-driven enterprises —
                were the least equipped to tell them in the digital public
                square.
              </p>
              <p>
                We built a company that bridges that gap. Our teams combine
                communication strategy, influencer ecosystems, content
                production, data analytics and campaign execution to help our
                clients reach audiences at scale — with the rigour public
                mandates demand and the creativity digital audiences expect.
              </p>
              <p>
                Today we operate across India with a verified network of more
                than a thousand creators, proprietary campaign technology and a
                team of strategists drawn from consulting, media, government
                communication and the creator economy.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-2xl bg-navy-950 p-10 shadow-premium">
              <div className="pointer-events-none absolute inset-0 bg-hero-grid [background-size:24px_24px]" aria-hidden />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400">
                <Target className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="relative mt-5 font-display text-2xl text-white">Our Mission</h2>
              <p className="relative mt-4 text-base leading-relaxed text-white/70">
                To create meaningful digital influence through strategic communication.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="card-premium h-full p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                <Eye className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-2xl text-navy-900">Our Vision</h2>
              <p className="mt-4 text-base leading-relaxed text-navy-600">
                To become India&apos;s most trusted narrative-building and audience engagement company.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Scale" title="The Narratives Media Today" />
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

      {/* Values */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Values"
            title="The Principles Behind Every Engagement"
            description="High-stakes communication demands more than creativity. It demands character."
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }) => (
              <StaggerItem key={title} className="h-full">
                <div className="card-premium h-full p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-semibold text-navy-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
