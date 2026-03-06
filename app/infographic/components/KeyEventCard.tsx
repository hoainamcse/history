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
      <div className="aged-border rounded-lg bg-linear-to-br from-infographic-turning-point/10 via-infographic-paper to-infographic-turning-point/5 p-4 md:p-5">
        <div className="flex flex-col md:flex-row gap-4">
          {Illustration && (
            <div className="shrink-0 aged-border rounded overflow-hidden">
              <Illustration className="w-full md:w-44 h-28 md:h-32" />
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-(family-name:--font-playfair) bg-infographic-turning-point text-infographic-paper text-xs font-bold px-3 py-1 rounded">
                {event.year}
              </span>
              <span className="font-(family-name:--font-playfair) text-xs font-bold text-infographic-turning-point italic">
                &#9733; {event.turningPointLabel}
              </span>
            </div>
            <h4 className="font-(family-name:--font-playfair) text-base font-bold text-infographic-ink mb-1">
              {event.name}
            </h4>
            <p className="font-(family-name:--font-source-serif) text-xs text-infographic-muted leading-relaxed">
              {event.description}
            </p>
            <div className="vintage-divider my-2" />
            <p className="font-(family-name:--font-source-serif) text-xs text-infographic-text font-semibold italic">
              &#10132; {event.significance}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-infographic-border rounded bg-infographic-paper/80 p-3 hover:shadow-md transition-shadow">
      <div className="flex flex-col md:flex-row gap-3">
        {Illustration && (
          <div className="shrink-0 border border-infographic-border rounded overflow-hidden">
            <Illustration className="w-full md:w-32 h-24 rounded" />
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-start gap-2 mb-1">
            <span className="font-(family-name:--font-playfair) bg-infographic-timeline/20 text-infographic-timeline text-xs font-bold px-2 py-0.5 rounded shrink-0">
              {event.year}
            </span>
            <h4 className="font-(family-name:--font-playfair) font-semibold text-infographic-ink text-sm">
              {event.name}
            </h4>
          </div>
          <p className="font-(family-name:--font-source-serif) text-xs text-infographic-muted leading-relaxed">
            &#10132; {event.significance}
          </p>
        </div>
      </div>
    </div>
  );
}
