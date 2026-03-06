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
      <div className="bg-infographic-north/8 p-3 border-b md:border-b-0 md:border-r border-infographic-border">
        <div className="flex items-center gap-2 mb-2">
          {/* Shield icon for North */}
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
            <path d="M12 2L20 7V14Q20 20 12 22Q4 20 4 14V7Z" fill="none" stroke="#2F4F4F" strokeWidth="1.5" />
            <polygon points="12,8 13.5,11 17,11 14,13.5 15,17 12,15 9,17 10,13.5 7,11 10.5,11" fill="none" stroke="#2F4F4F" strokeWidth="0.8" />
          </svg>
          <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-north text-xs uppercase tracking-wider">
            Miền Bắc
          </h3>
        </div>
        <ul className="space-y-1.5">
          {northActivities.map((activity, i) => (
            <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text flex gap-1.5 leading-relaxed">
              <span className="text-infographic-north mt-0.5 shrink-0">&#8227;</span>
              <span>{activity.description}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* South Vietnam track */}
      <div className="bg-infographic-south/8 p-3">
        <div className="flex items-center gap-2 mb-2">
          {/* Sword icon for South */}
          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
            <line x1="12" y1="2" x2="12" y2="18" stroke="#8B2500" strokeWidth="1.5" />
            <line x1="8" y1="6" x2="16" y2="6" stroke="#8B2500" strokeWidth="1.5" />
            <line x1="9" y1="18" x2="15" y2="18" stroke="#8B2500" strokeWidth="1.5" />
            <line x1="10" y1="20" x2="14" y2="20" stroke="#8B2500" strokeWidth="1" />
            <polygon points="12,2 10,5 14,5" fill="none" stroke="#8B2500" strokeWidth="0.8" />
          </svg>
          <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-south text-xs uppercase tracking-wider">
            Miền Nam
          </h3>
        </div>
        <ul className="space-y-1.5">
          {southActivities.map((activity, i) => (
            <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text flex gap-1.5 leading-relaxed">
              <span className="text-infographic-south mt-0.5 shrink-0">&#8227;</span>
              <span>{activity.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
