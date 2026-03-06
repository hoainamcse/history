interface Props {
  className?: string;
}

export default function SpringOffensive({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      aria-label="Tổng tiến công và nổi dậy Xuân 1975 - Giải phóng miền Nam"
      role="img"
    >
      {/* Warm sepia background */}
      <rect width="200" height="160" fill="#EDE0C8" rx="4" />
      <rect width="200" height="160" fill="#B8860B" opacity="0.08" rx="4" />

      {/* Independence Palace gate - architectural engraving */}
      <rect x="60" y="58" width="80" height="55" fill="none" stroke="#3E2723" strokeWidth="1.5" />
      <rect x="85" y="83" width="30" height="30" fill="#3E2723" opacity="0.1" />
      <rect x="62" y="53" width="8" height="60" fill="none" stroke="#3E2723" strokeWidth="1" />
      <rect x="130" y="53" width="8" height="60" fill="none" stroke="#3E2723" strokeWidth="1" />
      <rect x="55" y="48" width="90" height="10" fill="none" stroke="#3E2723" strokeWidth="1.5" />
      {/* Gate details - crosshatch */}
      {[65, 75, 85, 95, 105, 115, 125].map((x) => (
        <line key={x} x1={x} y1="58" x2={x} y2="48" stroke="#3E2723" strokeWidth="0.3" />
      ))}

      {/* Tank - woodcut style */}
      <g transform="translate(100, 103)">
        <rect x="-18" y="-5" width="36" height="13" rx="2" fill="none" stroke="#3E2723" strokeWidth="1.5" />
        <rect x="-13" y="-11" width="22" height="8" rx="1" fill="none" stroke="#3E2723" strokeWidth="1.5" />
        <line x1="9" y1="-9" x2="28" y2="-13" stroke="#3E2723" strokeWidth="2" />
        <ellipse cx="-13" cy="10" rx="5" ry="3" fill="none" stroke="#3E2723" strokeWidth="1" />
        <ellipse cx="13" cy="10" rx="5" ry="3" fill="none" stroke="#3E2723" strokeWidth="1" />
      </g>

      {/* Victory flag - engraved */}
      <line x1="100" y1="18" x2="100" y2="50" stroke="#6B4226" strokeWidth="1.5" />
      <circle cx="100" cy="18" r="2" fill="none" stroke="#6B4226" strokeWidth="1" />
      <g>
        <rect x="100" y="18" width="32" height="22" fill="none" stroke="#8B2500" strokeWidth="1.5" />
        <line x1="100" y1="18" x2="132" y2="40" stroke="#8B2500" strokeWidth="0.3" />
        <line x1="132" y1="18" x2="100" y2="40" stroke="#8B2500" strokeWidth="0.3" />
        <polygon
          points="116,23 118,28 123,28 119,32 120,37 116,34 112,37 113,32 109,28 114,28"
          fill="none"
          stroke="#B8860B"
          strokeWidth="1"
        />
      </g>

      {/* People - simple engraving */}
      {[30, 50, 150, 170].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={98 + (i % 2) * 7} r="3" fill="none" stroke="#3E2723" strokeWidth="1" />
          <line x1={x} y1={101 + (i % 2) * 7} x2={x} y2={120 + (i % 2) * 5} stroke="#3E2723" strokeWidth="1" />
          <line x1={x} y1={105 + (i % 2) * 7} x2={x - 5} y2={98 + (i % 2) * 7} stroke="#3E2723" strokeWidth="0.8" />
          <line x1={x} y1={105 + (i % 2) * 7} x2={x + 5} y2={98 + (i % 2) * 7} stroke="#3E2723" strokeWidth="0.8" />
        </g>
      ))}

      {/* Title */}
      <text x="100" y="148" fontSize="8" fill="#3E2723" fontWeight="bold" textAnchor="middle" fontStyle="italic">
        GIẢI PHÓNG MIỀN NAM 30/4/1975
      </text>

      <rect x="1" y="1" width="198" height="158" fill="none" stroke="#A0845C" strokeWidth="1" rx="3" />
    </svg>
  );
}
