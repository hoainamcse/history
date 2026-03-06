import type { USStrategy } from "../types";

interface StrategyBadgeProps {
  strategy: USStrategy;
}

export default function StrategyBadge({ strategy }: StrategyBadgeProps) {
  return (
    <div className="aged-border rounded bg-infographic-south/5 p-3 flex flex-col md:flex-row items-start md:items-center gap-3">
      {/* Shield icon */}
      <div className="shrink-0">
        <svg viewBox="0 0 48 56" className="w-10 h-12">
          <path
            d="M24 2 L44 12 L44 28 Q44 44 24 54 Q4 44 4 28 L4 12 Z"
            fill="none"
            stroke="#8B2500"
            strokeWidth="2"
          />
          <line x1="24" y1="20" x2="24" y2="40" stroke="#8B2500" strokeWidth="1" />
          <line x1="14" y1="30" x2="34" y2="30" stroke="#8B2500" strokeWidth="1" />
          <text x="24" y="17" fontSize="6" fill="#8B2500" textAnchor="middle" fontWeight="bold">US</text>
        </svg>
      </div>

      {/* Strategy info - compact */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className="font-(family-name:--font-playfair) bg-infographic-south text-infographic-paper text-xs font-bold px-2 py-0.5 rounded">
            {strategy.englishName}
          </span>
          <span className="font-(family-name:--font-playfair) font-bold text-infographic-ink text-sm">
            {strategy.name}
          </span>
        </div>
        <p className="font-(family-name:--font-source-serif) text-xs text-infographic-muted italic">
          &#9881; {strategy.method}
        </p>
      </div>

      {/* Defeat result - visual arrow */}
      <div className="shrink-0 flex items-center gap-1">
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path d="M4 12h16M14 6l6 6-6 6" fill="none" stroke="#2F4F4F" strokeWidth="2" />
        </svg>
        <span className="font-(family-name:--font-source-serif) text-xs font-bold text-infographic-north">
          {strategy.defeatDescription}
        </span>
      </div>
    </div>
  );
}
