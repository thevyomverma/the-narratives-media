import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import Counter from "@/components/Counter";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { CaseStudyCard } from "@/components/cards";
import { caseStudies, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Representative campaigns across tourism, public health, civic engagement and consumer launches — with verified reach, engagement and outcomes.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Campaigns That Moved Opinion, Behaviour and Markets"
        description="A selection of representative engagements. Client identities on public-sector and sensitive mandates are anonymized; metrics are drawn from verified campaign reporting."
      />

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Stagger className="grid gap-8 lg:grid-cols-2">
            {caseStudies.map((study) => (
              <StaggerItem key={study.slug} className="h-full">
                <CaseStudyCard study={study} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Cumulative Impact"
            title="The Numbers Behind the Work"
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

      <CtaBanner title="Your Campaign Could Be Next" />
    </>
  );
}
