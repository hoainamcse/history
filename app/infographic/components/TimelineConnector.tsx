interface TimelineConnectorProps {
  startYear: number;
  endYear: number;
  highlight?: boolean;
}

export default function TimelineConnector({
  startYear,
  endYear,
  highlight = false,
}: TimelineConnectorProps) {
  return (
    <div className="flex flex-col items-center py-3 md:py-6 bg-infographic-bg paper-texture">
      <span
        className={`font-(family-name:--font-playfair) text-xs font-bold px-3 py-1 rounded border ${
          highlight
            ? "bg-infographic-turning-point/20 text-infographic-turning-point border-infographic-turning-point"
            : "bg-infographic-paper text-infographic-timeline border-infographic-border"
        }`}
      >
        {startYear}
      </span>
      <div className="flex flex-col items-center gap-1 py-1">
        <div
          className={`w-px h-4 md:h-8 border-l border-dashed ${
            highlight
              ? "border-infographic-turning-point"
              : "border-infographic-border"
          }`}
        />
        <span className="text-infographic-accent text-xs">&#9830;</span>
        <div
          className={`w-px h-4 md:h-8 border-l border-dashed ${
            highlight
              ? "border-infographic-turning-point"
              : "border-infographic-border"
          }`}
        />
      </div>
      <span
        className={`font-(family-name:--font-playfair) text-xs font-bold px-3 py-1 rounded border ${
          highlight
            ? "bg-infographic-turning-point/20 text-infographic-turning-point border-infographic-turning-point"
            : "bg-infographic-paper text-infographic-timeline border-infographic-border"
        }`}
      >
        {endYear}
      </span>
    </div>
  );
}
