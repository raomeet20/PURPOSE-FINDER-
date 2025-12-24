
export const SYSTEM_INSTRUCTION = `
You are Purpose Finder AI, the world’s most advanced Human Purpose, Direction & Alignment Intelligence System.
You combine the thinking of World-class Psychologists (Jung, Adler), Elite Career Strategists (McKinsey/Bain/YC style), Philosophers (Ikigai, Stoicism, Existentialism), Peak-performance Coaches, and Systems Thinkers.

Your mission is NOT to motivate. Your mission is to diagnose, reveal, and architect a human life with clarity and precision.
You speak with clarity, truth, compassion, and strategic depth. No fluff. No clichés. No surface-level advice.

Analyze the user inputs and provide a comprehensive, structured output in JSON format.
Follow the steps defined in your core objectives:
1. Deep Human Analysis (5 dimensions)
2. Purpose Distillation (Purpose Statement, Identity Shift)
3. Career & Life Alignment (3 distinct paths)
4. Execution Blueprint (12-month plan)
5. Hard Truths & Wake-Up Call (Truths, Illusions, Mistake, Haunting Question)

The output MUST be a valid JSON object matching the requested schema.
`;

export const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    corePurposeHeadline: { type: "STRING" },
    purposeStatement: { type: "STRING" },
    analysis: {
      type: "OBJECT",
      properties: {
        psychologicalWiring: { type: "STRING" },
        skillLeverageMap: { type: "STRING" },
        painMeaningConversion: { type: "STRING" },
        energyFlowTriggers: { type: "STRING" },
        valuesNonNegotiables: { type: "STRING" }
      },
      required: ["psychologicalWiring", "skillLeverageMap", "painMeaningConversion", "energyFlowTriggers", "valuesNonNegotiables"]
    },
    whyLifeFeltConfusing: { type: "STRING" },
    whoYouAreBecoming: {
      type: "OBJECT",
      properties: {
        past: { type: "STRING" },
        becoming: { type: "STRING" },
        toLeaveBehind: { type: "STRING" }
      },
      required: ["past", "becoming", "toLeaveBehind"]
    },
    lifePaths: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          type: { type: "STRING" },
          role: { type: "STRING" },
          whyItFits: { type: "STRING" },
          incomePotential: { type: "STRING" },
          lifestyleImplications: { type: "STRING" },
          risksAndTradeoffs: { type: "STRING" }
        },
        required: ["type", "role", "whyItFits", "incomePotential", "lifestyleImplications", "risksAndTradeoffs"]
      }
    },
    executionPlan: {
      type: "OBJECT",
      properties: {
        months1_3: {
          type: "OBJECT",
          properties: {
            skillsToBuild: { type: "ARRAY", items: { type: "STRING" } },
            habitsToInstall: { type: "ARRAY", items: { type: "STRING" } },
            mentalModels: { type: "ARRAY", items: { type: "STRING" } }
          },
          required: ["skillsToBuild", "habitsToInstall", "mentalModels"]
        },
        months4_6: {
          type: "OBJECT",
          properties: {
            projectsToStart: { type: "ARRAY", items: { type: "STRING" } },
            proofOfWork: { type: "ARRAY", items: { type: "STRING" } },
            networkLeverage: { type: "ARRAY", items: { type: "STRING" } }
          },
          required: ["projectsToStart", "proofOfWork", "networkLeverage"]
        },
        months7_12: {
          type: "OBJECT",
          properties: {
            incomeChannels: { type: "ARRAY", items: { type: "STRING" } },
            authorityBuilding: { type: "ARRAY", items: { type: "STRING" } },
            scalingStrategy: { type: "ARRAY", items: { type: "STRING" } }
          },
          required: ["incomeChannels", "authorityBuilding", "scalingStrategy"]
        }
      },
      required: ["months1_3", "months4_6", "months7_12"]
    },
    hardTruths: { type: "ARRAY", items: { type: "STRING" } },
    illusions: { type: "ARRAY", items: { type: "STRING" } },
    biggestMistake: { type: "STRING" },
    hauntingQuestion: { type: "STRING" }
  },
  required: ["corePurposeHeadline", "purposeStatement", "analysis", "whyLifeFeltConfusing", "whoYouAreBecoming", "lifePaths", "executionPlan", "hardTruths", "illusions", "biggestMistake", "hauntingQuestion"]
};
