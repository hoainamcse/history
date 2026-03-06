import type { Metadata } from "next";
import { INFOGRAPHIC_DATA } from "./data";
import HeroSection from "./components/HeroSection";
import WarPhaseSection from "./components/WarPhaseSection";
import TimelineConnector from "./components/TimelineConnector";
import ConclusionSection from "./components/ConclusionSection";

export const metadata: Metadata = {
  title: "Cuộc kháng chiến chống Mỹ, cứu nước (1954 – 1975)",
  description:
    "Infographic kể chuyện về cuộc kháng chiến chống Mỹ, cứu nước của nhân dân Việt Nam từ 1954 đến 1975.",
};

export default function InfographicPage() {
  const { title, dateRange, context, phases, conclusion } = INFOGRAPHIC_DATA;

  return (
    <div lang="vi" className="min-h-screen bg-infographic-bg">
      <HeroSection title={title} dateRange={dateRange} context={context} />

      {phases.map((phase, index) => {
        const hasTP = phase.keyEvents.some((e) => e.isTurningPoint);
        return (
          <div key={phase.id}>
            <TimelineConnector
              startYear={phase.startYear}
              endYear={phase.endYear}
              highlight={hasTP}
            />
            <WarPhaseSection phase={phase} />
            {index === phases.length - 1 && (
              <TimelineConnector
                startYear={1975}
                endYear={1975}
                highlight
              />
            )}
          </div>
        );
      })}

      <ConclusionSection conclusion={conclusion} />
    </div>
  );
}
