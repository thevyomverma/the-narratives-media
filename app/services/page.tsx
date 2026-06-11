import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import WorkflowTimeline from "@/components/WorkflowTimeline";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { ServiceCard, PlatformCard } from "@/components/cards";
import { services, platforms } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Influencer marketing, political communication, government outreach, digital PR, social media management, narrative strategy, crisis communication and more.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="A Complete Portfolio of Strategic Communication Services"
        description="Twelve integrated service lines covering every stage of narrative building — from research and strategy to creator execution, monitoring and reporting."
      />

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.slug} className="h-full">
                <ServiceCard service={service} />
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
            eyebrow="Platform Expertise"
            title="Executed Across 8+ Major Platforms"
            description="Each service is delivered through platform-specific strategy, creator networks, distribution and analytics."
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

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Methodology"
            title="Every Service Runs on the Same Disciplined Workflow"
          />
          <div className="mt-16">
            <WorkflowTimeline />
          </div>
        </div>
      </section>

      <CtaBanner title="Discuss Your Service Requirements" />
    </>
  );
}
