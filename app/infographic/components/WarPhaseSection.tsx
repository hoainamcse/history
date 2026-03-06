import type { WarPhase } from "../types";
import KeyEventCard from "./KeyEventCard";
import StrategyBadge from "./StrategyBadge";
import NorthSouthTrack from "./NorthSouthTrack";

interface WarPhaseSectionProps {
  phase: WarPhase;
}

export default function WarPhaseSection({ phase }: WarPhaseSectionProps) {
  return (
    <section className="bg-infographic-phase-bg py-6 md:py-10 px-4 paper-texture">
      <div className="max-w-3xl mx-auto">
        {/* Phase header - compact */}
        <div className="text-center mb-4">
          <span className="font-(family-name:--font-playfair) inline-block bg-infographic-timeline text-infographic-paper text-xs font-bold px-4 py-1 rounded tracking-wider mb-1">
            {phase.dateRange}
          </span>
          <h2 className="font-(family-name:--font-playfair) text-lg md:text-xl font-bold text-infographic-ink">
            {phase.title}
          </h2>
          <div className="vintage-divider mx-auto max-w-24 mt-2" />
        </div>

        {/* US Strategy */}
        {phase.usStrategy && (
          <div className="mb-4">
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
          <div className="space-y-2">
            {phase.keyEvents.map((event) => (
              <KeyEventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
