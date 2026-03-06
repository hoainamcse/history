interface Props {
  className?: string;
}

export default function HoChiMinh({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      aria-label="Chủ tịch Hồ Chí Minh - Lãnh tụ cách mạng"
      role="img"
    >
      <rect width="200" height="160" fill="#EDE0C8" rx="4" />

      {/* Halo - engraved circles */}
      <circle cx="100" cy="65" r="42" fill="none" stroke="#C4A265" strokeWidth="0.5" />
      <circle cx="100" cy="65" r="36" fill="none" stroke="#C4A265" strokeWidth="0.3" strokeDasharray="2 2" />

      {/* Portrait - woodcut engraving style */}
      {/* Head */}
      <ellipse cx="100" cy="48" rx="16" ry="20" fill="none" stroke="#3E2723" strokeWidth="2" />
      {/* Hair */}
      <path d="M84 40 Q88 26, 100 24 Q112 26, 116 40" fill="none" stroke="#3E2723" strokeWidth="1.5" />
      {/* Beard - hatching lines */}
      <path d="M93 60 Q100 74, 107 60" fill="none" stroke="#6B4226" strokeWidth="1" />
      <path d="M95 62 Q100 72, 105 62" fill="none" stroke="#6B4226" strokeWidth="0.8" />
      <path d="M97 63 Q100 70, 103 63" fill="none" stroke="#6B4226" strokeWidth="0.6" />

      {/* Collar - cross-hatched */}
      <path d="M82 68 L87 62 L100 67 L113 62 L118 68 L114 82 L86 82 Z" fill="none" stroke="#3E2723" strokeWidth="1.5" />
      {/* Collar detail lines */}
      <line x1="90" y1="70" x2="90" y2="80" stroke="#3E2723" strokeWidth="0.3" />
      <line x1="95" y1="68" x2="95" y2="80" stroke="#3E2723" strokeWidth="0.3" />
      <line x1="105" y1="68" x2="105" y2="80" stroke="#3E2723" strokeWidth="0.3" />
      <line x1="110" y1="70" x2="110" y2="80" stroke="#3E2723" strokeWidth="0.3" />

      {/* Body */}
      <rect x="84" y="80" width="32" height="35" rx="2" fill="none" stroke="#3E2723" strokeWidth="1.5" />
      {/* Body crosshatch */}
      {[84, 88, 92, 96, 100, 104, 108, 112].map((x) => (
        <line key={x} x1={x} y1="82" x2={x} y2="115" stroke="#3E2723" strokeWidth="0.2" />
      ))}

      {/* Star on chest */}
      <polygon
        points="100,87 102,92 107,92 103,95 104,100 100,97 96,100 97,95 93,92 98,92"
        fill="none"
        stroke="#8B2500"
        strokeWidth="1"
      />

      {/* Name - elegant serif */}
      <text x="100" y="132" fontSize="10" fill="#3E2723" fontWeight="bold" textAnchor="middle" fontStyle="italic">
        Chủ tịch Hồ Chí Minh
      </text>
      <text x="100" y="144" fontSize="7" fill="#6B4226" textAnchor="middle" fontStyle="italic">
        (1890 – 1969)
      </text>

      <rect x="1" y="1" width="198" height="158" fill="none" stroke="#A0845C" strokeWidth="1" rx="3" />
    </svg>
  );
}
