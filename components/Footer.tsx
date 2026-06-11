import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Youtube } from "lucide-react";
import Logo from "@/components/Logo";

const serviceLinks = [
  "Influencer Marketing",
  "Government Outreach",
  "Political Communication",
  "Narrative Strategy",
  "Crisis Communication",
  "Social Media Management",
];

const industryLinks = ["Government", "Tourism", "Healthcare", "Startups", "Enterprises", "Consumer Brands"];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="The Narratives Media — Home">
            <Logo />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            A next-generation strategic communication and narrative intelligence
            company helping governments, institutions and brands shape public
            conversations and deliver measurable impact across digital India.
          </p>
          <p className="mt-4 font-display text-sm italic text-gold-400">
            Building Narratives. Driving Influence. Delivering Impact.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { icon: Linkedin, label: "LinkedIn" },
              { icon: Twitter, label: "X (Twitter)" },
              { icon: Instagram, label: "Instagram" },
              { icon: Youtube, label: "YouTube" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-all duration-300 hover:border-gold-400 hover:text-gold-400"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              { href: "/about", label: "About Us" },
              { href: "/solutions", label: "Solutions" },
              { href: "/case-studies", label: "Case Studies" },
              { href: "/insights", label: "Insights" },
              { href: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-gold-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {serviceLinks.map((s) => (
              <li key={s}>
                <Link href="/services" className="transition-colors hover:text-gold-400">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Industries</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {industryLinks.map((s) => (
              <li key={s}>
                <Link href="/industries" className="transition-colors hover:text-gold-400">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <span>New Delhi · Mumbai · Bengaluru, India</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <a href="mailto:hello@thenarrativesmedia.com" className="transition-colors hover:text-gold-400">
                hello@thenarrativesmedia.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
              <a href="tel:+911140000000" className="transition-colors hover:text-gold-400">
                +91 11 4000 0000
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} The Narratives Media. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-gold-400">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-gold-400">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
