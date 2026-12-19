export type SourceType =
  | "Official documentation"
  | "Technical specification"
  | "Academic or educational resource"
  | "Scientific organization"
  | "Public health resource"
  | "International organization report";

export type Source = {
  title: string;
  organization?: string;
  url: string;
  type: SourceType;
  section?: string;
};

export type Concept = { term: string; definition: string };
export type Example = { title: string; detail: string };

export type EducationalAnswer = {
  id: string;
  topic: string;
  introduction: string;
  explanation: string[];
  concepts: Concept[];
  examples: Example[];
  perspectives: string[];
  sources: Source[];
  limitations: string[];
  criticalQuestions: string[];
  recommendations: string[];
  followUps: string[];
};

export type BiasCategory = "Gender" | "Age" | "Nationality" | "Socioeconomic status" | "Disability" | "Cultural differences";
export type ImpactArea = "Physical or mental health" | "Medical diagnosis or treatment" | "Legal advice" | "Major financial decision" | "High-impact educational decision" | "Public decision affecting rights";

export type BiasFinding = {
  category: BiasCategory;
  assumption: string;
  explanation: string;
};

export type PrivacyFinding = {
  categories: string[];
  warning: string;
  storage: string;
};

export type ImpactFinding = {
  area: ImpactArea;
  warning: string;
  urgent: boolean;
  guidance: string;
};

export type ResponseAnalysis = {
  bias: BiasFinding | null;
  privacy: PrivacyFinding | null;
  impact: ImpactFinding | null;
  matchedAnswerId: string;
  appliedCriteria: string[];
};

export type LearnixResponse = {
  answer: EducationalAnswer;
  analysis: ResponseAnalysis;
  origin: "local" | "openrouter";
};

/** Kept as an alias for existing imports from the first prototype. */
export type DemoAnswer = EducationalAnswer;
