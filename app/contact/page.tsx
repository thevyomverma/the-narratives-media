import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a consultation with The Narratives Media. Strategic communication, influencer marketing and digital outreach for governments, institutions and brands.",
};

const contactDetails = [
  {
    icon: MapPin,
    title: "Offices",
    lines: ["New Delhi · Mumbai · Bengaluru", "India"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["hello@thenarrativesmedia.com", "partnerships@thenarrativesmedia.com"],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+91 11 4000 0000", "Mon–Sat, 10:00–19:00 IST"],
  },
  {
    icon: Clock,
    title: "Response Time",
    lines: ["Within one business day", "Crisis mandates: within hours"],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Build Your Next Narrative"
        description="Tell us about your communication objectives. A senior strategist — not a sales representative — will respond within one business day."
      />

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2">
            <h2 className="font-display text-2xl text-navy-900">Contact Information</h2>
            <p className="mt-4 text-sm leading-relaxed text-navy-600">
              For government and institutional mandates, we are equipped to
              respond to RFPs, EOIs and empanelment processes with complete
              documentation.
            </p>
            <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              {contactDetails.map(({ icon: Icon, title, lines }) => (
                <div key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900">{title}</h3>
                    {lines.map((l) => (
                      <p key={l} className="mt-1 text-sm text-navy-600">
                        {l}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
