import type { HistoricalContext } from "../types";
import NorthSouthMap from "./illustrations/NorthSouthMap";

interface HeroSectionProps {
  title: string;
  dateRange: string;
  context: HistoricalContext;
}

export default function HeroSection({
  title,
  dateRange,
  context,
}: HeroSectionProps) {
  return (
    <section className="relative bg-infographic-ink text-infographic-paper py-16 md:py-24 px-4 paper-texture overflow-hidden">
      {/* Aged vignette overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/40 pointer-events-none" />

      <div className="relative max-w-3xl mx-auto text-center">
        <div className="text-infographic-accent text-2xl mb-2 tracking-[0.5em]">&#10038; &#10038; &#10038;</div>
        <p className="font-(family-name:--font-source-serif) text-infographic-accent text-sm tracking-[0.3em] uppercase mb-6">
          Bài 8 ~ Lịch sử Việt Nam
        </p>

        <h1 className="font-(family-name:--font-playfair) text-3xl md:text-5xl font-bold leading-tight mb-3 text-infographic-paper">
          {title}
        </h1>
        <p className="font-(family-name:--font-playfair) text-xl md:text-2xl text-infographic-accent italic mb-8">
          {dateRange}
        </p>

        <div className="vintage-divider mx-auto max-w-xs mb-8" />

        <div className="flex justify-center mb-8">
          <NorthSouthMap className="w-44 h-44 md:w-56 md:h-56" />
        </div>

        {/* Compact context */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto text-sm">
          <div className="aged-border rounded bg-infographic-north/20 p-3 text-left">
            <h3 className="font-(family-name:--font-playfair) text-infographic-accent font-bold mb-1 text-xs uppercase tracking-wider">Miền Bắc ~ Hậu phương</h3>
            <p className="font-(family-name:--font-source-serif) text-infographic-paper/80 text-xs leading-relaxed">{context.northRole}</p>
          </div>
          <div className="aged-border rounded bg-infographic-south/20 p-3 text-left">
            <h3 className="font-(family-name:--font-playfair) text-infographic-accent font-bold mb-1 text-xs uppercase tracking-wider">Miền Nam ~ Tiền tuyến</h3>
            <p className="font-(family-name:--font-source-serif) text-infographic-paper/80 text-xs leading-relaxed">{context.southRole}</p>
          </div>
        </div>

        <p className="font-(family-name:--font-playfair) text-infographic-accent font-semibold text-base mt-6 italic">
          &ldquo;{context.sharedMission}&rdquo;
        </p>

        <div className="text-infographic-accent text-2xl mt-4 tracking-[0.5em]">&#10038; &#10038; &#10038;</div>
      </div>
    </section>
  );
}
