import type { HistoricalContext } from "../types";
import NorthSouthMap from "./illustrations/NorthSouthMap";
import HoChiMinh from "./illustrations/HoChiMinh";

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
    <section className="relative bg-infographic-ink text-infographic-paper py-12 md:py-20 px-4 paper-texture overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/40 pointer-events-none" />

      <div className="relative max-w-3xl mx-auto text-center">
        <div className="text-infographic-accent text-2xl mb-2 tracking-[0.5em]">&#10038; &#10038; &#10038;</div>
        <p className="font-(family-name:--font-source-serif) text-infographic-accent text-xs tracking-[0.3em] uppercase mb-4">
          Bài 8 ~ Lịch sử Việt Nam
        </p>

        <h1 className="font-(family-name:--font-playfair) text-3xl md:text-5xl font-bold leading-tight mb-2 text-infographic-paper">
          {title}
        </h1>
        <p className="font-(family-name:--font-playfair) text-xl md:text-2xl text-infographic-accent italic mb-6">
          {dateRange}
        </p>

        <div className="vintage-divider mx-auto max-w-xs mb-6" />

        {/* Visual showcase - Map and Portrait side by side */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-6">
          <NorthSouthMap className="w-36 h-52 md:w-44 md:h-64" />
          <HoChiMinh className="w-40 h-32 md:w-48 md:h-36" />
        </div>

        <p className="font-(family-name:--font-playfair) text-infographic-accent font-semibold text-base italic">
          &ldquo;{context.sharedMission}&rdquo;
        </p>

        <div className="text-infographic-accent text-2xl mt-4 tracking-[0.5em]">&#10038; &#10038; &#10038;</div>
      </div>
    </section>
  );
}
