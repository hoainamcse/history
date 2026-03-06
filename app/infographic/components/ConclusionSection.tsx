import type { VictoryConclusion } from "../types";
import VietnamFlag from "./illustrations/VietnamFlag";

interface ConclusionSectionProps {
  conclusion: VictoryConclusion;
}

export default function ConclusionSection({
  conclusion,
}: ConclusionSectionProps) {
  return (
    <section className="bg-linear-to-b from-infographic-phase-bg to-infographic-ink py-10 md:py-16 px-4 paper-texture">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <VietnamFlag className="w-20 h-20 md:w-28 md:h-28 mx-auto mb-4" />
          <h2 className="font-(family-name:--font-playfair) text-xl md:text-2xl font-bold text-infographic-ink">
            Nguyên nhân thắng lợi &amp; Ý nghĩa lịch sử
          </h2>
          <div className="vintage-divider mx-auto max-w-48 mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="aged-border rounded bg-infographic-paper p-4">
            <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-ink mb-3 text-sm uppercase tracking-wider">
              &#9733; Nguyên nhân chủ quan
            </h3>
            <ul className="space-y-2">
              {conclusion.subjectiveCauses.map((cause, i) => (
                <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text flex gap-2 leading-relaxed">
                  <span className="text-infographic-turning-point shrink-0 font-bold">{i + 1}.</span>
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="aged-border rounded bg-infographic-paper p-4">
            <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-ink mb-3 text-sm uppercase tracking-wider">
              &#9733; Nguyên nhân khách quan
            </h3>
            <ul className="space-y-2">
              {conclusion.objectiveCauses.map((cause, i) => (
                <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text flex gap-2 leading-relaxed">
                  <span className="text-infographic-turning-point shrink-0 font-bold">{i + 1}.</span>
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="aged-border rounded bg-infographic-paper/90 p-5 mb-8">
          <h3 className="font-(family-name:--font-playfair) font-bold text-infographic-ink mb-4 text-sm text-center uppercase tracking-wider">
            Ý nghĩa lịch sử
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-(family-name:--font-playfair) font-semibold text-infographic-south mb-2 text-xs uppercase tracking-wider">
                &#9670; Đối với Việt Nam
              </h4>
              <ul className="space-y-1.5">
                {conclusion.domesticSignificance.map((item, i) => (
                  <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-(family-name:--font-playfair) font-semibold text-infographic-north mb-2 text-xs uppercase tracking-wider">
                &#9670; Đối với thế giới
              </h4>
              <ul className="space-y-1.5">
                {conclusion.internationalSignificance.map((item, i) => (
                  <li key={i} className="font-(family-name:--font-source-serif) text-xs text-infographic-text leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center text-infographic-paper pt-4">
          <div className="text-infographic-accent text-lg tracking-[0.5em] mb-2">&#10038; &#10038; &#10038;</div>
          <p className="font-(family-name:--font-playfair) text-base font-semibold italic">
            Kỉ nguyên đất nước độc lập, thống nhất, đi lên chủ nghĩa xã hội
          </p>
          <div className="text-infographic-accent text-lg tracking-[0.5em] mt-2">&#10038; &#10038; &#10038;</div>
        </div>
      </div>
    </section>
  );
}
