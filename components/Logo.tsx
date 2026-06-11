export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 font-display text-base font-bold text-navy-950">
        N
      </span>
      <span className="leading-none">
        <span
          className={`block text-[15px] font-bold tracking-[0.18em] ${
            dark ? "text-navy-900" : "text-white"
          }`}
        >
          THE NARRATIVES
        </span>
        <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.5em] text-gold-500">
          MEDIA
        </span>
      </span>
    </span>
  );
}
