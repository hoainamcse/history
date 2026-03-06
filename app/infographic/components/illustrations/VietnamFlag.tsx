interface Props {
  className?: string;
}

export default function VietnamFlag({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      aria-label="Quốc kỳ Việt Nam - Biểu tượng chiến thắng và thống nhất"
      role="img"
    >
      {/* Circular antique background */}
      <circle cx="100" cy="80" r="70" fill="#EDE0C8" />
      <circle cx="100" cy="80" r="70" fill="none" stroke="#A0845C" strokeWidth="1" />
      <circle cx="100" cy="80" r="66" fill="none" stroke="#C4A265" strokeWidth="0.5" strokeDasharray="3 2" />

      {/* Flagpole - engraved */}
      <line x1="65" y1="20" x2="65" y2="140" stroke="#6B4226" strokeWidth="2" />
      <circle cx="65" cy="20" r="3" fill="none" stroke="#B8860B" strokeWidth="1" />
      <circle cx="65" cy="20" r="1" fill="#B8860B" />

      {/* Flag - woodcut style with hatching */}
      <path
        d="M68 25 Q100 20, 135 28 L135 80 Q100 85, 68 78 Z"
        fill="none"
        stroke="#8B2500"
        strokeWidth="2"
      />
      {/* Flag crosshatch for color effect */}
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={70 + i * 2} y1={26 + i * 0.5} x2={70 + i * 2} y2={77 - i * 0.3} stroke="#8B2500" strokeWidth="0.4" opacity="0.5" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`h${i}`} x1="70" y1={30 + i * 6} x2="133" y2={32 + i * 6} stroke="#8B2500" strokeWidth="0.3" opacity="0.4" />
      ))}

      {/* Star - engraved */}
      <polygon
        points="100,38 104,48 115,48 106,55 109,65 100,58 91,65 94,55 85,48 96,48"
        fill="none"
        stroke="#B8860B"
        strokeWidth="1.5"
      />

      {/* Radiating lines - compass style */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <line
          key={angle}
          x1="100"
          y1="80"
          x2={100 + Math.cos((angle * Math.PI) / 180) * 68}
          y2={80 + Math.sin((angle * Math.PI) / 180) * 68}
          stroke="#C4A265"
          strokeWidth="0.3"
          opacity="0.3"
        />
      ))}
    </svg>
  );
}
