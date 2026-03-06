interface Props {
  className?: string;
}

export default function DongKhoi({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      aria-label="Phong trào Đồng Khởi 1960 - Nhân dân miền Nam nổi dậy"
      role="img"
    >
      <rect width="200" height="160" fill="#EDE0C8" rx="4" />

      {/* Radiating sun - woodcut style */}
      <circle cx="100" cy="130" r="28" fill="none" stroke="#B8860B" strokeWidth="1" />
      <circle cx="100" cy="130" r="20" fill="none" stroke="#B8860B" strokeWidth="0.5" />
      {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165].map((angle) => (
        <line
          key={angle}
          x1="100"
          y1="130"
          x2={100 + Math.cos((angle * Math.PI) / 180) * 45}
          y2={130 - Math.sin((angle * Math.PI) / 180) * 45}
          stroke="#B8860B"
          strokeWidth="0.4"
          opacity="0.4"
        />
      ))}

      {/* People silhouettes - engraved uprising */}
      {[30, 55, 75, 100, 125, 145, 170].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={92 - (i % 3) * 5} r="3" fill="none" stroke="#3E2723" strokeWidth="1.2" />
          <line
            x1={x}
            y1={95 - (i % 3) * 5}
            x2={x}
            y2={118 - (i % 3) * 3}
            stroke="#3E2723"
            strokeWidth="1"
          />
          {/* Raised arms */}
          <line
            x1={x}
            y1={100 - (i % 3) * 4}
            x2={x - 6}
            y2={88 - (i % 3) * 5}
            stroke="#3E2723"
            strokeWidth="0.8"
          />
          <line
            x1={x}
            y1={100 - (i % 3) * 4}
            x2={x + 6}
            y2={88 - (i % 3) * 5}
            stroke="#3E2723"
            strokeWidth="0.8"
          />
        </g>
      ))}

      {/* Banner - engraved */}
      <rect x="45" y="18" width="110" height="24" rx="1" fill="none" stroke="#8B2500" strokeWidth="1.5" />
      {/* Banner crosshatch */}
      {Array.from({ length: 15 }).map((_, i) => (
        <line key={i} x1={48 + i * 7} y1="19" x2={48 + i * 7} y2="41" stroke="#8B2500" strokeWidth="0.3" opacity="0.3" />
      ))}
      <text x="100" y="34" fontSize="9" fill="#3E2723" fontWeight="bold" textAnchor="middle" fontStyle="italic">
        ĐỒNG KHỞI 1960
      </text>

      {/* Ground - engraved terrain */}
      <path d="M0 128 Q50 120, 100 124 Q150 128, 200 120" fill="none" stroke="#6B4226" strokeWidth="0.8" />
      <path d="M0 135 Q50 128, 100 132 Q150 136, 200 128" fill="none" stroke="#6B4226" strokeWidth="0.5" />

      <rect x="1" y="1" width="198" height="158" fill="none" stroke="#A0845C" strokeWidth="1" rx="3" />
    </svg>
  );
}
