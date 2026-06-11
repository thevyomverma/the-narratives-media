import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing the use of The Narratives Media website and services.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing this website, you agree to these Terms & Conditions. If you do not agree, please discontinue use of the site.",
  },
  {
    title: "2. Services",
    body: "Descriptions of services, solutions and case studies on this website are informational. Specific deliverables, timelines and commercial terms for any engagement are governed exclusively by a written agreement executed between The Narratives Media and the client.",
  },
  {
    title: "3. Intellectual Property",
    body: "All content on this website — including text, design, graphics and branding — is the property of The Narratives Media and may not be reproduced without prior written consent.",
  },
  {
    title: "4. Case Studies & Metrics",
    body: "Case studies presented are representative of our work. Certain client identities are anonymized for confidentiality, particularly on public-sector and sensitive mandates. Metrics reflect campaign reporting at the time of the engagement.",
  },
  {
    title: "5. Limitation of Liability",
    body: "The Narratives Media is not liable for any indirect or consequential loss arising from use of this website. Nothing on this site constitutes a guarantee of specific campaign outcomes outside a contracted engagement.",
  },
  {
    title: "6. Governing Law",
    body: "These terms are governed by the laws of India. Courts in New Delhi shall have exclusive jurisdiction over any disputes.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Effective date: January 2026. Terms governing the use of this website and our services."
      />
      <section className="py-20 sm:py-24">
        <div className="container-x max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-xl text-navy-900">{s.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
