import type { Activity } from "../types";

interface NorthSouthTrackProps {
  northActivities: Activity[];
  southActivities: Activity[];
}

export default function NorthSouthTrack({
  northActivities,
  southActivities,
}: NorthSouthTrackProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 mb-6 aged-border rounded overflow-hidden">
      {/* North Vietnam track */}
      <div className="bg-infographic-north/8 p-4 border-b md:border-b-0 md:border-r border-infographic-border">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-infographic-accent">&#9733;</span>
          <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-north text-sm uppercase tracking-wider">
            Miền Bắc
          </h3>
        </div>
        <ul className="space-y-2">
          {northActivities.map((activity, i) => (
            <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text flex gap-2 leading-relaxed">
              <span className="text-infographic-north mt-0.5 shrink-0">&#8227;</span>
              <span>{activity.description}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* South Vietnam track */}
      <div className="bg-infographic-south/8 p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-infographic-accent">&#9733;</span>
          <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-south text-sm uppercase tracking-wider">
            Miền Nam
          </h3>
        </div>
        <ul className="space-y-2">
          {southActivities.map((activity, i) => (
            <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text flex gap-2 leading-relaxed">
              <span className="text-infographic-south mt-0.5 shrink-0">&#8227;</span>
              <span>{activity.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
