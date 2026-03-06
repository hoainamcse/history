import type { KeyEvent } from "../types";
import DongKhoi from "./illustrations/DongKhoi";
import ApBac from "./illustrations/ApBac";
import TetOffensive from "./illustrations/TetOffensive";
import DienBienPhuSky from "./illustrations/DienBienPhuSky";
import SpringOffensive from "./illustrations/SpringOffensive";

const illustrationMap: Record<string, React.ComponentType<{ className?: string }>> = {
  DongKhoi,
  ApBac,
  TetOffensive,
  DienBienPhuSky,
  SpringOffensive,
};

interface KeyEventCardProps {
  event: KeyEvent;
}

export default function KeyEventCard({ event }: KeyEventCardProps) {
  const Illustration = event.illustrationKey
    ? illustrationMap[event.illustrationKey]
    : null;

  if (event.isTurningPoint) {
    return (
      <div className="aged-border rounded-lg bg-linear-to-br from-infographic-turning-point/10 via-infographic-paper to-infographic-turning-point/5 p-4">
        {/* Illustration takes center stage for turning points */}
        {Illustration && (
          <div className="mb-3 aged-border rounded overflow-hidden">
            <Illustration className="w-full h-36 md:h-44" />
          </div>
        )}
        <div className="flex items-center gap-2 mb-1">
          <span className="font-(family-name:--font-playfair) bg-infographic-turning-point text-infographic-paper text-xs font-bold px-3 py-1 rounded">
            {event.year}
          </span>
          <span className="font-(family-name:--font-playfair) text-xs font-bold text-infographic-turning-point italic">
            &#9733; {event.turningPointLabel}
          </span>
        </div>
        <h4 className="font-(family-name:--font-playfair) text-base font-bold text-infographic-ink">
          {event.name}
        </h4>
        <p className="font-(family-name:--font-source-serif) text-xs text-infographic-ink/70 italic mt-1">
          &#10132; {event.significance}
        </p>
      </div>
    );
  }

  // Non-turning-point events: compact with illustration or icon
  return (
    <div className="border border-infographic-border rounded bg-infographic-paper/80 p-3 hover:shadow-md transition-shadow">
      <div className="flex gap-3 items-center">
        {Illustration ? (
          <div className="shrink-0 border border-infographic-border rounded overflow-hidden">
            <Illustration className="w-28 h-20 md:w-36 md:h-24" />
          </div>
        ) : (
          /* Small decorative icon for events without illustrations */
          <div className="shrink-0">
            <svg viewBox="0 0 40 40" className="w-10 h-10">
              <circle cx="20" cy="20" r="18" fill="none" stroke="#C4A265" strokeWidth="0.8" />
              <polygon
                points="20,6 23,15 32,15 25,21 27,30 20,24 13,30 15,21 8,15 17,15"
                fill="none"
                stroke="#B8860B"
                strokeWidth="1"
              />
            </svg>
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-(family-name:--font-playfair) bg-infographic-timeline/20 text-infographic-timeline text-xs font-bold px-2 py-0.5 rounded shrink-0">
              {event.year}
            </span>
            <h4 className="font-(family-name:--font-playfair) font-semibold text-infographic-ink text-sm">
              {event.name}
            </h4>
          </div>
          <p className="font-(family-name:--font-source-serif) text-xs text-infographic-muted italic">
            &#10132; {event.significance}
          </p>
        </div>
      </div>
    </div>
  );
}
