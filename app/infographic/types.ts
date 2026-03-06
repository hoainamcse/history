export interface Activity {
  description: string;
  region: "north" | "south";
}

export interface KeyEvent {
  id: string;
  name: string;
  year: number;
  description: string;
  significance: string;
  isTurningPoint: boolean;
  turningPointLabel: string | null;
  illustrationKey: string;
}

export interface USStrategy {
  name: string;
  englishName: string;
  description: string;
  method: string;
  defeatDescription: string;
}

export interface WarPhase {
  id: string;
  title: string;
  dateRange: string;
  startYear: number;
  endYear: number;
  northActivities: Activity[];
  southActivities: Activity[];
  keyEvents: KeyEvent[];
  usStrategy: USStrategy | null;
}

export interface HistoricalContext {
  worldContext: string[];
  northRole: string;
  southRole: string;
  sharedMission: string;
}

export interface VictoryConclusion {
  subjectiveCauses: string[];
  objectiveCauses: string[];
  domesticSignificance: string[];
  internationalSignificance: string[];
}

export interface InfographicData {
  title: string;
  dateRange: string;
  context: HistoricalContext;
  phases: WarPhase[];
  conclusion: VictoryConclusion;
}
