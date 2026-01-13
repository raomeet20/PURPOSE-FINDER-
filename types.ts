
// Fix: Added missing PlanTier export used in PricingSelection.tsx
export type PlanTier = 'foundation' | 'elite';

export interface UserData {
  age?: string;
  background?: string;
  skills?: string;
  experience?: string;
  interests?: string;
  frustrations?: string;
  energyPatterns?: string;
  lifestyleDesires?: string;
  constraints?: string;
  freeFlowText?: string;
}

export interface LifePath {
  type: 'Safe' | 'High-Growth' | 'Contrarian';
  role: string;
  whyItFits: string;
  incomePotential: string;
  lifestyleImplications: string;
  risksAndTradeoffs: string;
}

export interface ExecutionPhase {
  skillsToBuild: string[];
  habitsToInstall: string[];
  mentalModels: string[];
}

export interface MomentumPhase {
  projectsToStart: string[];
  proofOfWork: string[];
  networkLeverage: string[];
}

export interface LeveragePhase {
  incomeChannels: string[];
  authorityBuilding: string[];
  scalingStrategy: string[];
}

export interface PurposeAnalysis {
  corePurposeHeadline: string;
  purposeStatement: string;
  analysis: {
    psychologicalWiring: string;
    skillLeverageMap: string;
    painMeaningConversion: string;
    energyFlowTriggers: string;
    valuesNonNegotiables: string;
  };
  whyLifeFeltConfusing: string;
  whoYouAreBecoming: {
    past: string;
    becoming: string;
    toLeaveBehind: string;
  };
  lifePaths: LifePath[];
  executionPlan: {
    months1_3: ExecutionPhase;
    months4_6: MomentumPhase;
    months7_12: LeveragePhase;
  };
  hardTruths: string[];
  illusions: string[];
  biggestMistake: string;
  hauntingQuestion: string;
}
