import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { TestimonialCard } from "@/components/cards";
import { industries, testimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Sector expertise across government, tourism, education, healthcare, infrastructure, startups, technology, enterprises, consumer brands, real estate and automotive.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries Served"
        title="Sector Expertise That Shapes Sharper Narratives"
        description="Twelve sectors. One common thread: audiences that demand credibility. We bring deep understanding of how each sector's stakeholders think, talk and decide."
      />

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(({ title, description, icon: Icon }) => (
              <StaggerItem key={title} className="h-full">
                <div className="card-premium group h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-950">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h2 className="mt-5 font-display text-xl text-navy-900">{title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-navy-600">{description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Client Voices"
            title="What Our Partners Say"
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

      <CtaBanner title="Bring Sector-Smart Communication to Your Mission" />
    </>
  );
}
