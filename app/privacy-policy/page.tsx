import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Narratives Media collects, uses and protects your information.",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "We collect information you provide directly — such as your name, organization, email address, phone number and campaign requirements submitted through our contact forms — along with standard technical data such as browser type, device information and pages visited, collected through cookies and similar technologies.",
  },
  {
    title: "2. How We Use Your Information",
    body: "Information is used to respond to enquiries, prepare proposals, deliver contracted services, improve our website experience and, where you have consented, share relevant insights and updates. We do not sell personal information to third parties.",
  },
  {
    title: "3. Data Protection",
    body: "We apply administrative, technical and contractual safeguards appropriate to the sensitivity of the information we handle, including information shared in connection with government and institutional mandates. Access is restricted to personnel who require it to serve the engagement.",
  },
  {
    title: "4. Data Retention",
    body: "Enquiry information is retained for as long as needed to respond and for legitimate business records. Engagement data is retained per contractual and statutory requirements applicable in India.",
  },
  {
    title: "5. Your Rights",
    body: "You may request access to, correction of, or deletion of your personal information by writing to privacy@thenarrativesmedia.com. We respond to verified requests within statutory timelines under applicable Indian data protection law.",
  },
  {
    title: "6. Updates to This Policy",
    body: "We may update this policy periodically. Material changes will be reflected on this page with a revised effective date.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Effective date: January 2026. This policy explains how The Narratives Media collects, uses and protects your information."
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
