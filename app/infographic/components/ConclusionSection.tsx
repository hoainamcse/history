import type { VictoryConclusion } from "../types";
import VietnamFlag from "./illustrations/VietnamFlag";
import HoChiMinh from "./illustrations/HoChiMinh";

interface ConclusionSectionProps {
  conclusion: VictoryConclusion;
}

function CauseIcon({ type }: { type: "subjective" | "objective" }) {
  if (type === "subjective") {
    return (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
        <circle cx="16" cy="10" r="6" fill="none" stroke="#B8860B" strokeWidth="1.2" />
        <path d="M8 28 Q8 18 16 18 Q24 18 24 28" fill="none" stroke="#B8860B" strokeWidth="1.2" />
        <polygon points="16,4 17,7 20,7 18,9 19,12 16,10 13,12 14,9 12,7 15,7" fill="none" stroke="#B8860B" strokeWidth="0.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
      <circle cx="16" cy="16" r="12" fill="none" stroke="#B8860B" strokeWidth="1" />
      <path d="M8 16 Q12 8 16 12 Q20 8 24 16 Q20 24 16 20 Q12 24 8 16Z" fill="none" stroke="#B8860B" strokeWidth="0.8" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <line
          key={a}
          x1="16"
          y1="16"
          x2={16 + Math.cos((a * Math.PI) / 180) * 13}
          y2={16 + Math.sin((a * Math.PI) / 180) * 13}
          stroke="#B8860B"
          strokeWidth="0.3"
        />
      ))}
    </svg>
  );
}

function SignificanceIcon({ type }: { type: "domestic" | "international" }) {
  if (type === "domestic") {
    return (
      <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0">
        <polygon points="16,2 18,10 26,10 20,15 22,24 16,19 10,24 12,15 6,10 14,10" fill="none" stroke="#8B2500" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0">
      <circle cx="16" cy="16" r="13" fill="none" stroke="#2F4F4F" strokeWidth="1" />
      <ellipse cx="16" cy="16" rx="6" ry="13" fill="none" stroke="#2F4F4F" strokeWidth="0.6" />
      <line x1="3" y1="16" x2="29" y2="16" stroke="#2F4F4F" strokeWidth="0.6" />
      <line x1="5" y1="9" x2="27" y2="9" stroke="#2F4F4F" strokeWidth="0.4" />
      <line x1="5" y1="23" x2="27" y2="23" stroke="#2F4F4F" strokeWidth="0.4" />
    </svg>
  );
}

export default function ConclusionSection({
  conclusion,
}: ConclusionSectionProps) {
  return (
    <section className="bg-linear-to-b from-infographic-phase-bg to-infographic-ink py-10 md:py-14 px-4 paper-texture">
      <div className="max-w-3xl mx-auto">
        {/* Visual header with illustrations */}
        <div className="flex flex-col items-center mb-6">
          <div className="flex items-center gap-4 mb-3">
            <VietnamFlag className="w-16 h-16 md:w-20 md:h-20" />
            <HoChiMinh className="w-20 h-16 md:w-24 md:h-20" />
          </div>
          <h2 className="font-(family-name:--font-playfair) text-lg md:text-xl font-bold text-infographic-ink">
            Nguyên nhân &amp; Ý nghĩa
          </h2>
          <div className="vintage-divider mx-auto max-w-32 mt-2" />
        </div>

        {/* Causes - icon-driven cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          <div className="aged-border rounded bg-infographic-paper p-3">
            <div className="flex items-center gap-2 mb-2">
              <CauseIcon type="subjective" />
              <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-ink text-xs uppercase tracking-wider">
                Chủ quan
              </h3>
            </div>
            <ul className="space-y-1">
              {conclusion.subjectiveCauses.map((cause, i) => (
                <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text flex gap-1.5">
                  <span className="text-infographic-turning-point shrink-0">&#9670;</span>
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="aged-border rounded bg-infographic-paper p-3">
            <div className="flex items-center gap-2 mb-2">
              <CauseIcon type="objective" />
              <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-ink text-xs uppercase tracking-wider">
                Khách quan
              </h3>
            </div>
            <ul className="space-y-1">
              {conclusion.objectiveCauses.map((cause, i) => (
                <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text flex gap-1.5">
                  <span className="text-infographic-turning-point shrink-0">&#9670;</span>
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Significance - compact icon-based */}
        <div className="aged-border rounded bg-infographic-paper/90 p-4 mb-6">
          <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-ink mb-3 text-xs text-center uppercase tracking-wider">
            Ý nghĩa lịch sử
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <SignificanceIcon type="domestic" />
                <h4 className="font-(family-name:--font-playfair) font-semibold text-infographic-south text-xs uppercase tracking-wider">
                  Việt Nam
                </h4>
              </div>
              <ul className="space-y-1">
                {conclusion.domesticSignificance.map((item, i) => (
                  <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <SignificanceIcon type="international" />
                <h4 className="font-(family-name:--font-playfair) font-semibold text-infographic-north text-xs uppercase tracking-wider">
                  Thế giới
                </h4>
              </div>
              <ul className="space-y-1">
                {conclusion.internationalSignificance.map((item, i) => (
                  <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center text-infographic-paper pt-2">
          <div className="text-infographic-accent text-lg tracking-[0.5em] mb-2">&#10038; &#10038; &#10038;</div>
          <p className="font-(family-name:--font-playfair) text-base font-semibold italic">
            Độc lập — Thống nhất — Đi lên CNXH
          </p>
          <div className="text-infographic-accent text-lg tracking-[0.5em] mt-2">&#10038; &#10038; &#10038;</div>
        </div>
      </div>
    </section>
  );
}
