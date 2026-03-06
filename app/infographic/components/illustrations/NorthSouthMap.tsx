interface Props {
  className?: string;
}

export default function NorthSouthMap({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 200 300"
      className={className}
      aria-label="Bản đồ Việt Nam chia hai miền Nam Bắc"
      role="img"
    >
      {/* Antique map compass rose */}
      <circle cx="170" cy="30" r="18" fill="none" stroke="#C4A265" strokeWidth="0.5" />
      <circle cx="170" cy="30" r="14" fill="none" stroke="#C4A265" strokeWidth="0.3" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <line
          key={angle}
          x1="170"
          y1="30"
          x2={170 + Math.cos((angle * Math.PI) / 180) * 16}
          y2={30 + Math.sin((angle * Math.PI) / 180) * 16}
          stroke="#C4A265"
          strokeWidth="0.4"
        />
      ))}
      <text x="170" y="13" fontSize="5" fill="#A0845C" textAnchor="middle" fontStyle="italic">N</text>

      {/* North Vietnam - engraved with hatching */}
      <path
        d="M80 20 L120 15 L140 40 L130 60 L120 80 L110 100 L105 120 L100 140 L95 145 L85 140 L80 130 L70 110 L65 90 L60 70 L65 50 L70 35 Z"
        fill="none"
        stroke="#2F4F4F"
        strokeWidth="2"
      />
      {/* North hatching - diagonal lines */}
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={`nh${i}`}
          x1={65 + i * 5}
          y1={25 + i * 3}
          x2={70 + i * 5}
          y2={130 - i * 5}
          stroke="#2F4F4F"
          strokeWidth="0.3"
          opacity="0.4"
          clipPath="url(#northClip)"
        />
      ))}

      {/* Demarcation line - engraved */}
      <line
        x1="55"
        y1="145"
        x2="115"
        y2="145"
        stroke="#B8860B"
        strokeWidth="1.5"
        strokeDasharray="6 3"
      />
      <text x="120" y="148" fontSize="7" fill="#B8860B" fontWeight="bold" fontStyle="italic">
        Vĩ tuyến 17
      </text>

      {/* South Vietnam - engraved with crosshatch */}
      <path
        d="M95 145 L100 150 L105 160 L110 175 L115 190 L120 210 L125 230 L120 250 L110 265 L95 275 L85 270 L80 255 L85 235 L80 215 L75 195 L80 175 L85 160 L90 150 Z"
        fill="none"
        stroke="#8B2500"
        strokeWidth="2"
      />
      {/* South hatching */}
      {Array.from({ length: 10 }).map((_, i) => (
        <line
          key={`sh${i}`}
          x1={80 + i * 3}
          y1={150 + i * 5}
          x2={85 + i * 3}
          y2={270 - i * 8}
          stroke="#8B2500"
          strokeWidth="0.3"
          opacity="0.4"
        />
      ))}

      {/* Labels - serif style */}
      <text x="55" y="80" fontSize="9" fill="#2F4F4F" fontWeight="bold" textAnchor="middle" fontStyle="italic">
        Miền Bắc
      </text>
      <text x="105" y="220" fontSize="9" fill="#8B2500" fontWeight="bold" textAnchor="middle" fontStyle="italic">
        Miền Nam
      </text>

      {/* Hanoi marker - engraved */}
      <circle cx="90" cy="55" r="3" fill="none" stroke="#2F4F4F" strokeWidth="1.5" />
      <circle cx="90" cy="55" r="1" fill="#2F4F4F" />
      <text x="96" y="53" fontSize="6" fill="#3E2723" fontStyle="italic">
        Hà Nội
      </text>

      {/* Saigon marker - engraved */}
      <circle cx="105" cy="255" r="3" fill="none" stroke="#8B2500" strokeWidth="1.5" />
      <circle cx="105" cy="255" r="1" fill="#8B2500" />
      <text x="111" y="253" fontSize="6" fill="#3E2723" fontStyle="italic">
        Sài Gòn
      </text>

      {/* Decorative border frame */}
      <rect x="15" y="5" width="170" height="290" fill="none" stroke="#A0845C" strokeWidth="0.5" rx="2" />
      <rect x="18" y="8" width="164" height="284" fill="none" stroke="#C4A265" strokeWidth="0.3" strokeDasharray="4 3" rx="2" />
    </svg>
  );
}
