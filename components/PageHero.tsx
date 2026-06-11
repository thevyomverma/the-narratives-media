import { Reveal } from "@/components/Reveal";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-36 sm:pb-24 sm:pt-44">
      <div
        className="pointer-events-none absolute inset-0 bg-hero-grid [background-size:28px_28px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-48 -left-32 h-96 w-96 rounded-full bg-navy-500/30 blur-3xl"
        aria-hidden
      />
      <Reveal className="container-x relative max-w-3xl">
        <p className="eyebrow-light">{eyebrow}</p>
        <h1 className="h-display mt-4 text-white lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
          {description}
        </p>
      </Reveal>
    </section>
  );
}
