interface Props {
  className?: string;
}

export default function DienBienPhuSky({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      aria-label="Chiến thắng Điện Biên Phủ trên không 1972"
      role="img"
    >
      <rect width="200" height="160" fill="#EDE0C8" rx="4" />
      <rect width="200" height="160" fill="#3E2723" opacity="0.05" rx="4" />

      {/* B-52 bomber - woodcut engraving */}
      <g transform="translate(110, 42) rotate(15)">
        <ellipse cx="0" cy="0" rx="28" ry="4" fill="none" stroke="#3E2723" strokeWidth="1.5" />
        <line x1="-23" y1="0" x2="-23" y2="-18" stroke="#3E2723" strokeWidth="1.5" />
        <polygon points="-28,-18 -23,-18 -18,-18 -23,-23" fill="none" stroke="#3E2723" strokeWidth="1" />
        {/* Wings */}
        <line x1="-10" y1="0" x2="-10" y2="14" stroke="#3E2723" strokeWidth="1.5" />
        <line x1="10" y1="0" x2="10" y2="14" stroke="#3E2723" strokeWidth="1.5" />
        {/* Fire/smoke - engraved burst */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1="22"
            y1="2"
            x2={22 + Math.cos((angle * Math.PI) / 180) * 8}
            y2={2 + Math.sin((angle * Math.PI) / 180) * 8}
            stroke="#B8860B"
            strokeWidth="0.6"
          />
        ))}
        <circle cx="22" cy="2" r="4" fill="none" stroke="#B8860B" strokeWidth="1" />
      </g>

      {/* Anti-aircraft beams - engraved lines */}
      <line x1="30" y1="138" x2="80" y2="42" stroke="#6B4226" strokeWidth="0.8" strokeDasharray="4 2" />
      <line x1="60" y1="138" x2="100" y2="38" stroke="#6B4226" strokeWidth="0.6" strokeDasharray="3 2" />
      <line x1="150" y1="138" x2="120" y2="48" stroke="#6B4226" strokeWidth="0.8" strokeDasharray="4 2" />

      {/* Missile trail */}
      <line x1="50" y1="128" x2="95" y2="52" stroke="#8B2500" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="95" cy="52" r="2.5" fill="none" stroke="#8B2500" strokeWidth="1" />

      {/* City below - Hanoi skyline engraved */}
      <path d="M0 125 L200 125" stroke="#3E2723" strokeWidth="0.8" />
      <rect x="20" y="113" width="10" height="12" fill="none" stroke="#3E2723" strokeWidth="1" />
      <rect x="45" y="108" width="15" height="17" fill="none" stroke="#3E2723" strokeWidth="1" />
      <rect x="80" y="106" width="12" height="19" fill="none" stroke="#3E2723" strokeWidth="1" />
      <rect x="120" y="110" width="18" height="15" fill="none" stroke="#3E2723" strokeWidth="1" />
      <rect x="155" y="113" width="12" height="12" fill="none" stroke="#3E2723" strokeWidth="1" />
      {/* Building hatching */}
      {[24, 50, 55, 85, 128, 134, 160].map((x) => (
        <line key={x} x1={x} y1="108" x2={x} y2="125" stroke="#3E2723" strokeWidth="0.2" opacity="0.3" />
      ))}

      {/* Title */}
      <rect x="10" y="5" width="180" height="20" rx="1" fill="none" stroke="#2F4F4F" strokeWidth="1.5" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={i} x1={14 + i * 7.5} y1="6" x2={14 + i * 7.5} y2="24" stroke="#2F4F4F" strokeWidth="0.2" opacity="0.3" />
      ))}
      <text x="100" y="19" fontSize="7.5" fill="#3E2723" fontWeight="bold" textAnchor="middle" fontStyle="italic">
        ĐIỆN BIÊN PHỦ TRÊN KHÔNG 1972
      </text>

      <rect x="1" y="1" width="198" height="158" fill="none" stroke="#A0845C" strokeWidth="1" rx="3" />
    </svg>
  );
}
