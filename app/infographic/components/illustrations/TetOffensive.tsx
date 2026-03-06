interface Props {
  className?: string;
}

export default function TetOffensive({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      aria-label="Tổng tiến công Tết Mậu Thân 1968 - Bước ngoặt thứ hai"
      role="img"
    >
      <rect width="200" height="160" fill="#EDE0C8" rx="4" />
      <rect width="200" height="160" fill="#3E2723" opacity="0.06" rx="4" />

      {/* City skyline - architectural engraving */}
      <rect x="20" y="78" width="15" height="50" fill="none" stroke="#3E2723" strokeWidth="1" />
      <rect x="40" y="68" width="20" height="60" fill="none" stroke="#3E2723" strokeWidth="1" />
      <rect x="65" y="83" width="12" height="45" fill="none" stroke="#3E2723" strokeWidth="1" />
      <rect x="82" y="58" width="25" height="70" fill="none" stroke="#3E2723" strokeWidth="1.2" />
      <rect x="112" y="73" width="18" height="55" fill="none" stroke="#3E2723" strokeWidth="1" />
      <rect x="135" y="63" width="22" height="65" fill="none" stroke="#3E2723" strokeWidth="1" />
      <rect x="162" y="78" width="18" height="50" fill="none" stroke="#3E2723" strokeWidth="1" />
      {/* Building hatching */}
      {[25, 48, 70, 90, 95, 120, 143, 150, 170].map((x) => (
        <line key={x} x1={x} y1="60" x2={x} y2="128" stroke="#3E2723" strokeWidth="0.2" opacity="0.3" />
      ))}

      {/* Explosion flashes - engraved burst */}
      <g transform="translate(50, 73)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1="0"
            y1="0"
            x2={Math.cos((angle * Math.PI) / 180) * 12}
            y2={Math.sin((angle * Math.PI) / 180) * 12}
            stroke="#B8860B"
            strokeWidth="0.8"
          />
        ))}
        <circle cx="0" cy="0" r="4" fill="none" stroke="#B8860B" strokeWidth="1" />
      </g>
      <g transform="translate(140, 68)">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <line
            key={angle}
            x1="0"
            y1="0"
            x2={Math.cos((angle * Math.PI) / 180) * 10}
            y2={Math.sin((angle * Math.PI) / 180) * 10}
            stroke="#B8860B"
            strokeWidth="0.6"
          />
        ))}
        <circle cx="0" cy="0" r="3" fill="none" stroke="#B8860B" strokeWidth="0.8" />
      </g>

      {/* Advancing soldiers - engraved */}
      {[25, 50, 75, 100, 125, 150, 175].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={113 + (i % 2) * 5} r="2.5" fill="none" stroke="#3E2723" strokeWidth="1" />
          <line
            x1={x}
            y1={116 + (i % 2) * 5}
            x2={x}
            y2={132 + (i % 2) * 3}
            stroke="#3E2723"
            strokeWidth="0.8"
          />
        </g>
      ))}

      {/* Title banner - engraved */}
      <rect x="35" y="15" width="130" height="22" rx="1" fill="none" stroke="#8B2500" strokeWidth="1.5" />
      {Array.from({ length: 18 }).map((_, i) => (
        <line key={i} x1={38 + i * 7} y1="16" x2={38 + i * 7} y2="36" stroke="#8B2500" strokeWidth="0.25" opacity="0.3" />
      ))}
      <text x="100" y="30" fontSize="9" fill="#3E2723" fontWeight="bold" textAnchor="middle" fontStyle="italic">
        TẾT MẬU THÂN 1968
      </text>

      {/* Turning point star - engraved */}
      <polygon
        points="100,2 103,10 111,10 104,15 107,23 100,18 93,23 96,15 89,10 97,10"
        fill="none"
        stroke="#B8860B"
        strokeWidth="1.2"
      />

      <rect x="1" y="1" width="198" height="158" fill="none" stroke="#A0845C" strokeWidth="1" rx="3" />
    </svg>
  );
}
