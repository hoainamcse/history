import type { WarPhase } from "../types";
import KeyEventCard from "./KeyEventCard";
import StrategyBadge from "./StrategyBadge";
import NorthSouthTrack from "./NorthSouthTrack";

interface WarPhaseSectionProps {
  phase: WarPhase;
}

export default function WarPhaseSection({ phase }: WarPhaseSectionProps) {
  return (
    <section className="bg-infographic-phase-bg py-8 md:py-14 px-4 paper-texture">
      <div className="max-w-3xl mx-auto">
        {/* Phase header */}
        <div className="text-center mb-6">
          <div className="text-infographic-accent text-sm mb-1">&#10048; &#10048; &#10048;</div>
          <span className="font-(family-name:--font-playfair) inline-block bg-infographic-timeline text-infographic-paper text-xs font-bold px-4 py-1 rounded tracking-wider mb-2">
            {phase.dateRange}
          </span>
          <h2 className="font-(family-name:--font-playfair) text-xl md:text-2xl font-bold text-infographic-ink">
            {phase.title}
          </h2>
          <div className="vintage-divider mx-auto max-w-32 mt-3" />
        </div>

        {/* US Strategy */}
        {phase.usStrategy && (
          <div className="mb-6">
            <StrategyBadge strategy={phase.usStrategy} />
          </div>
        )}

        {/* North-South Track */}
        <NorthSouthTrack
          northActivities={phase.northActivities}
          southActivities={phase.southActivities}
        />

        {/* Key Events */}
        {phase.keyEvents.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-ink text-sm uppercase tracking-wider flex items-center gap-2">
              <span className="text-infographic-accent">&#9876;</span>
              Sự kiện chính
            </h3>
            {phase.keyEvents.map((event) => (
              <KeyEventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
