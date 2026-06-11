import { Reveal } from "@/components/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  center = true,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={dark ? "eyebrow-light justify-center" : "eyebrow justify-center"}>
        {eyebrow}
      </p>
      <h2 className={`h-display mt-4 ${dark ? "text-white" : "text-navy-900"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-white/70" : "text-navy-600"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
