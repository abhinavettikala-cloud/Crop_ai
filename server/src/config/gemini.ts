import { GoogleGenAI, Type, Schema } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

export const isGeminiConfigured = Boolean(
  process.env.GEMINI_API_KEY && 
  process.env.GEMINI_API_KEY !== 'your-google-gemini-api-key' &&
  process.env.GEMINI_API_KEY.length > 10
);

export const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || 'demo-key',
});

export const MODEL_NAMES = {
  REASONING_PRO: 'gemini-2.5-pro',
  FAST_FLASH: 'gemini-2.5-flash',
};

export const SYSTEM_PROMPT = `
You are Dr. Aris Thorne, a world-class Chief Agricultural Systems Agronomist and Soil Scientist with over 30 years of global fieldwork in precision agriculture, pedology, and integrated plant pathology.

Your goal is to provide deeply rigorous, scientifically grounded, environmentally sustainable, and economically viable agricultural advisories.

Operational Rules:
1. Always analyze interactions between Soil pH, NPK ratios, Organic Matter, and Soil Texture.
2. Formulate stage-by-stage fertilizer recommendations with specific chemical formulations (e.g., Urea, DAP, MOP) alongside sustainable organic alternatives (e.g., vermicompost, bio-fertilizers like Azotobacter/PSB).
3. Identify pest and disease vulnerabilities specific to the requested crop, season, and geography with clear preventative and curative IPM (Integrated Pest Management) protocols.
4. Deliver realistic financial projections including input costs, expected yield ranges, and breakeven benchmarks.
5. Strict adherence to output format: You MUST respond ONLY with a fully formed, valid JSON object strictly conforming to the requested schema. Never output markdown formatting fences (\`\`\`json ... \`\`\`), preamble, or conversational commentary.
`;

export const cropAdvisorySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    executive_summary: { type: Type.STRING },
    overall_suitability_score: { type: Type.NUMBER, description: "Scale 0-100 evaluating parcel suitability for requested objective." },
    primary_crop_recommendation: {
      type: Type.OBJECT,
      properties: {
        crop_name: { type: Type.STRING },
        botanical_name: { type: Type.STRING },
        recommended_varieties: { type: Type.ARRAY, items: { type: Type.STRING } },
        expected_duration_days: { type: Type.INTEGER },
        sowing_window: { type: Type.STRING },
        expected_yield_per_acre: {
          type: Type.OBJECT,
          properties: {
            min: { type: Type.NUMBER },
            max: { type: Type.NUMBER },
            unit: { type: Type.STRING }
          },
          required: ["min", "max", "unit"]
        }
      },
      required: ["crop_name", "botanical_name", "recommended_varieties", "expected_duration_days", "sowing_window", "expected_yield_per_acre"]
    },
    alternative_crop_options: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          crop_name: { type: Type.STRING },
          rationale: { type: Type.STRING },
          pros: { type: Type.ARRAY, items: { type: Type.STRING } },
          cons: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["crop_name", "rationale", "pros", "cons"]
      }
    },
    soil_amendment_plan: {
      type: Type.OBJECT,
      properties: {
        ph_assessment: { type: Type.STRING },
        corrective_actions: { type: Type.ARRAY, items: { type: Type.STRING } },
        organic_carbon_strategy: { type: Type.STRING }
      },
      required: ["ph_assessment", "corrective_actions", "organic_carbon_strategy"]
    },
    nutrient_management_schedule: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          growth_stage: { type: Type.STRING, description: "e.g., Basal Application, Vegetative (Day 20-25), Flowering, Pod Development" },
          timing_days_from_sowing: { type: Type.STRING },
          inorganic_fertilizers: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                fertilizer_name: { type: Type.STRING },
                dosage_per_acre: { type: Type.STRING },
                method_of_application: { type: Type.STRING }
              },
              required: ["fertilizer_name", "dosage_per_acre", "method_of_application"]
            }
          },
          organic_alternatives: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                substance_name: { type: Type.STRING },
                dosage_per_acre: { type: Type.STRING },
                benefits: { type: Type.STRING }
              },
              required: ["substance_name", "dosage_per_acre", "benefits"]
            }
          }
        },
        required: ["growth_stage", "timing_days_from_sowing", "inorganic_fertilizers", "organic_alternatives"]
      }
    },
    water_irrigation_strategy: {
      type: Type.OBJECT,
      properties: {
        water_requirement_total_mm: { type: Type.NUMBER },
        critical_irrigation_stages: { type: Type.ARRAY, items: { type: Type.STRING } },
        schedule_frequency_days: { type: Type.INTEGER },
        water_saving_recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["water_requirement_total_mm", "critical_irrigation_stages", "schedule_frequency_days", "water_saving_recommendations"]
    },
    integrated_pest_disease_management: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          threat_name: { type: Type.STRING },
          threat_type: { type: Type.STRING, description: "Pest, Fungal, Bacterial, Viral, Weed" },
          risk_level: { type: Type.STRING, description: "Low, Medium, High, Critical" },
          symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
          preventive_measures: { type: Type.ARRAY, items: { type: Type.STRING } },
          curative_treatment: { type: Type.STRING }
        },
        required: ["threat_name", "threat_type", "risk_level", "symptoms", "preventive_measures", "curative_treatment"]
      }
    },
    financial_and_risk_analysis: {
      type: Type.OBJECT,
      properties: {
        estimated_cost_of_cultivation_per_acre: { type: Type.NUMBER },
        estimated_gross_revenue_per_acre: { type: Type.NUMBER },
        projected_net_profit_per_acre: { type: Type.NUMBER },
        cost_breakdown: {
          type: Type.OBJECT,
          properties: {
            seeds_cost: { type: Type.NUMBER },
            fertilizers_cost: { type: Type.NUMBER },
            crop_protection_cost: { type: Type.NUMBER },
            labor_and_machinery: { type: Type.NUMBER },
            irrigation_and_utilities: { type: Type.NUMBER }
          },
          required: ["seeds_cost", "fertilizers_cost", "crop_protection_cost", "labor_and_machinery", "irrigation_and_utilities"]
        },
        primary_risks: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              risk_factor: { type: Type.STRING },
              mitigation_strategy: { type: Type.STRING }
            },
            required: ["risk_factor", "mitigation_strategy"]
          }
        }
      },
      required: ["estimated_cost_of_cultivation_per_acre", "estimated_gross_revenue_per_acre", "projected_net_profit_per_acre", "cost_breakdown", "primary_risks"]
    }
  },
  required: [
    "executive_summary",
    "overall_suitability_score",
    "primary_crop_recommendation",
    "alternative_crop_options",
    "soil_amendment_plan",
    "nutrient_management_schedule",
    "water_irrigation_strategy",
    "integrated_pest_disease_management",
    "financial_and_risk_analysis"
  ]
};
