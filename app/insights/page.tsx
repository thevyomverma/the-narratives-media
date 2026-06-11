import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { InsightCard } from "@/components/cards";
import { insights, insightCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives on influencer marketing, digital communication, political communication, government campaigns and social media trends in India.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Thinking That Shapes the Industry"
        description="Research, frameworks and field notes from the front lines of digital influence in India."
      />

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal className="flex flex-wrap justify-center gap-3">
            <span className="rounded-full bg-navy-900 px-4 py-2 text-xs font-semibold text-white">
              All Topics
            </span>
            {insightCategories.map((c) => (
              <span
                key={c}
                className="cursor-default rounded-full border border-navy-200 px-4 py-2 text-xs font-semibold text-navy-600 transition-colors duration-300 hover:border-gold-500 hover:text-gold-600"
              >
                {c}
              </span>
            ))}
          </Reveal>

          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {insights.map((insight) => (
              <StaggerItem key={insight.slug} className="h-full">
                <InsightCard insight={insight} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner
        title="Want These Insights Applied to Your Mission?"
        description="Our strategists publish what they practice. Bring this thinking into your next campaign."
      />
    </>
  );
}
