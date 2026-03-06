import type { USStrategy } from "../types";

interface StrategyBadgeProps {
  strategy: USStrategy;
}

export default function StrategyBadge({ strategy }: StrategyBadgeProps) {
  return (
    <div className="aged-border rounded bg-infographic-south/5 p-4">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="font-(family-name:--font-playfair) bg-infographic-south text-infographic-paper text-xs font-bold px-3 py-1 rounded">
          {strategy.englishName}
        </span>
        <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-text text-sm">
          {strategy.name}
        </h3>
      </div>
      <p className="font-(family-name:--font-source-serif) text-xs text-infographic-muted leading-relaxed">
        {strategy.description}
      </p>
      <p className="font-(family-name:--font-source-serif) text-xs text-infographic-muted italic mt-1">
        &#9881; {strategy.method}
      </p>
      <div className="vintage-divider my-3" />
      <p className="font-(family-name:--font-source-serif) text-xs font-semibold text-infographic-north">
        &#10004; {strategy.defeatDescription}
      </p>
    </div>
  );
}
