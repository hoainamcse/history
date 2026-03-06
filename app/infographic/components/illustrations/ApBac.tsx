interface Props {
  className?: string;
}

export default function ApBac({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      aria-label="Trận Ấp Bắc 1963 - Chiến thắng quân sự quan trọng"
      role="img"
    >
      <rect width="200" height="160" fill="#EDE0C8" rx="4" />

      {/* Rice paddy fields - engraved lines */}
      <path d="M0 108 Q50 103, 100 106 Q150 110, 200 104" fill="none" stroke="#6B4226" strokeWidth="0.6" />
      <path d="M0 115 Q50 110, 100 113 Q150 117, 200 111" fill="none" stroke="#6B4226" strokeWidth="0.5" />
      <path d="M0 122 Q50 117, 100 120 Q150 124, 200 118" fill="none" stroke="#6B4226" strokeWidth="0.4" />
      <path d="M0 129 Q50 124, 100 127 Q150 131, 200 125" fill="none" stroke="#6B4226" strokeWidth="0.3" />

      {/* Downed helicopter - woodcut style */}
      <g transform="translate(130, 50) rotate(25)">
        <ellipse cx="0" cy="0" rx="18" ry="5" fill="none" stroke="#3E2723" strokeWidth="1.5" />
        <line x1="-18" y1="0" x2="-32" y2="-2" stroke="#3E2723" strokeWidth="1.5" />
        <line x1="5" y1="-5" x2="5" y2="-14" stroke="#3E2723" strokeWidth="1" />
        {/* Smoke - engraved spirals */}
        <path d="M15,-5 Q20,-10 15,-15 Q10,-10 18,-18" fill="none" stroke="#6B4226" strokeWidth="0.8" />
        <path d="M20,-3 Q28,-12 22,-20" fill="none" stroke="#6B4226" strokeWidth="0.5" />
      </g>

      {/* Vietnamese soldiers - engraved */}
      {[35, 55, 75].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={78 + i * 3} r="3" fill="none" stroke="#3E2723" strokeWidth="1.2" />
          <line x1={x} y1={81 + i * 3} x2={x} y2={98 + i * 2} stroke="#3E2723" strokeWidth="1" />
          {/* Weapon */}
          <line x1={x + 3} y1={86 + i * 3} x2={x + 14} y2={78 + i * 3} stroke="#3E2723" strokeWidth="1" />
        </g>
      ))}

      {/* Victory star - engraved */}
      <polygon
        points="100,15 103,25 114,25 105,31 108,42 100,35 92,42 95,31 86,25 97,25"
        fill="none"
        stroke="#8B2500"
        strokeWidth="1.5"
      />

      {/* Title */}
      <text x="100" y="56" fontSize="10" fill="#3E2723" fontWeight="bold" textAnchor="middle" fontStyle="italic">
        ẤP BẮC 1963
      </text>

      <rect x="1" y="1" width="198" height="158" fill="none" stroke="#A0845C" strokeWidth="1" rx="3" />
    </svg>
  );
}
