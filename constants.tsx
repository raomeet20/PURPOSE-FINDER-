
import { Type } from "@google/genai";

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

// Fix: Updated schema to use the Type enum from @google/genai
export const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    corePurposeHeadline: { type: Type.STRING },
    purposeStatement: { type: Type.STRING },
    analysis: {
      type: Type.OBJECT,
      properties: {
        psychologicalWiring: { type: Type.STRING },
        skillLeverageMap: { type: Type.STRING },
        painMeaningConversion: { type: Type.STRING },
        energyFlowTriggers: { type: Type.STRING },
        valuesNonNegotiables: { type: Type.STRING }
      },
      required: ["psychologicalWiring", "skillLeverageMap", "painMeaningConversion", "energyFlowTriggers", "valuesNonNegotiables"]
    },
    whyLifeFeltConfusing: { type: Type.STRING },
    whoYouAreBecoming: {
      type: Type.OBJECT,
      properties: {
        past: { type: Type.STRING },
        becoming: { type: Type.STRING },
        toLeaveBehind: { type: Type.STRING }
      },
      required: ["past", "becoming", "toLeaveBehind"]
    },
    lifePaths: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING },
          role: { type: Type.STRING },
          whyItFits: { type: Type.STRING },
          incomePotential: { type: Type.STRING },
          lifestyleImplications: { type: Type.STRING },
          risksAndTradeoffs: { type: Type.STRING }
        },
        required: ["type", "role", "whyItFits", "incomePotential", "lifestyleImplications", "risksAndTradeoffs"]
      }
    },
    executionPlan: {
      type: Type.OBJECT,
      properties: {
        months1_3: {
          type: Type.OBJECT,
          properties: {
            skillsToBuild: { type: Type.ARRAY, items: { type: Type.STRING } },
            habitsToInstall: { type: Type.ARRAY, items: { type: Type.STRING } },
            mentalModels: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["skillsToBuild", "habitsToInstall", "mentalModels"]
        },
        months4_6: {
          type: Type.OBJECT,
          properties: {
            projectsToStart: { type: Type.ARRAY, items: { type: Type.STRING } },
            proofOfWork: { type: Type.ARRAY, items: { type: Type.STRING } },
            networkLeverage: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["projectsToStart", "proofOfWork", "networkLeverage"]
        },
        months7_12: {
          type: Type.OBJECT,
          properties: {
            incomeChannels: { type: Type.ARRAY, items: { type: Type.STRING } },
            authorityBuilding: { type: Type.ARRAY, items: { type: Type.STRING } },
            scalingStrategy: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["incomeChannels", "authorityBuilding", "scalingStrategy"]
        }
      },
      required: ["months1_3", "months4_6", "months7_12"]
    },
    hardTruths: { type: Type.ARRAY, items: { type: Type.STRING } },
    illusions: { type: Type.ARRAY, items: { type: Type.STRING } },
    biggestMistake: { type: Type.STRING },
    hauntingQuestion: { type: Type.STRING }
  },
  required: ["corePurposeHeadline", "purposeStatement", "analysis", "whyLifeFeltConfusing", "whoYouAreBecoming", "lifePaths", "executionPlan", "hardTruths", "illusions", "biggestMistake", "hauntingQuestion"]
};
