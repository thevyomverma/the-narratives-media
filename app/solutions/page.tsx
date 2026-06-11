import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import DashboardPreview from "@/components/DashboardPreview";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { SolutionCard } from "@/components/cards";
import { solutions, whyUs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "End-to-end communication solutions: government communication, tourism promotion, election campaign management, corporate brand building, citizen engagement and more.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="End-to-End Communication Solutions"
        description="Purpose-built programs that combine strategy, creators, content, technology and measurement around a single mission — yours."
      />

      <section className="relative overflow-hidden bg-navy-900 py-20 sm:py-28">
        <div
          className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
          aria-hidden
        />
        <div className="container-x relative">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s) => (
              <StaggerItem key={s.slug} className="h-full">
                <SolutionCard solution={s} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Us"
            title="Built to Deliver at Institutional Scale"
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

      <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-hero-grid [background-size:28px_28px]" aria-hidden />
        <div className="container-x relative">
          <SectionHeading
            dark
            eyebrow="Technology"
            title="Every Solution Runs on the Narratives Campaign OS"
            description="Real-time visibility into creators, deliverables, billing and performance — for you and for us."
          />
          <div className="mt-14">
            <DashboardPreview />
          </div>
        </div>
      </section>

      <CtaBanner title="Design Your Solution With Us" />
    </>
  );
}
