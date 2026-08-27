export interface UserProfile {
  id: string;
  full_name: string;
  phone?: string;
  organization?: string;
  role: 'farmer' | 'agronomist' | 'researcher' | 'admin';
  unit_preference: 'metric' | 'imperial';
  created_at?: string;
  updated_at?: string;
}

export interface FarmParcel {
  id: string;
  user_id: string;
  name: string;
  area: number;
  area_unit: 'acres' | 'hectares';
  latitude: number;
  longitude: number;
  elevation_meters?: number;
  soil_type: string;
  soil_ph: number;
  organic_carbon_percent?: number;
  nitrogen_ppm: number;
  phosphorus_ppm: number;
  potassium_ppm: number;
  electrical_conductivity?: number;
  irrigation_source: string;
  water_quality: 'fresh' | 'moderate' | 'brackish';
  created_at?: string;
  updated_at?: string;
}

export interface InorganicFertilizer {
  fertilizer_name: string;
  dosage_per_acre: string;
  method_of_application: string;
}

export interface OrganicAlternative {
  substance_name: string;
  dosage_per_acre: string;
  benefits: string;
}

export interface NutrientStage {
  growth_stage: string;
  timing_days_from_sowing: string;
  inorganic_fertilizers: InorganicFertilizer[];
  organic_alternatives: OrganicAlternative[];
}

export interface AlternativeCropOption {
  crop_name: string;
  rationale: string;
  pros: string[];
  cons: string[];
}

export interface IntegratedPestThreat {
  threat_name: string;
  threat_type: string;
  risk_level: 'Low' | 'Medium' | 'High' | 'Critical';
  symptoms: string[];
  preventive_measures: string[];
  curative_treatment: string;
}

export interface CostBreakdown {
  seeds_cost: number;
  fertilizers_cost: number;
  crop_protection_cost: number;
  labor_and_machinery: number;
  irrigation_and_utilities: number;
}

export interface RiskFactor {
  risk_factor: string;
  mitigation_strategy: string;
}

export interface FinancialAndRiskAnalysis {
  estimated_cost_of_cultivation_per_acre: number;
  estimated_gross_revenue_per_acre: number;
  projected_net_profit_per_acre: number;
  cost_breakdown: CostBreakdown;
  primary_risks: RiskFactor[];
}

export interface PrimaryCropRecommendation {
  crop_name: string;
  botanical_name: string;
  recommended_varieties: string[];
  expected_duration_days: number;
  sowing_window: string;
  expected_yield_per_acre: {
    min: number;
    max: number;
    unit: string;
  };
}

export interface SoilAmendmentPlan {
  ph_assessment: string;
  corrective_actions: string[];
  organic_carbon_strategy: string;
}

export interface WaterIrrigationStrategy {
  water_requirement_total_mm: number;
  critical_irrigation_stages: string[];
  schedule_frequency_days: number;
  water_saving_recommendations: string[];
}

export interface CropAdvisoryPayload {
  executive_summary: string;
  overall_suitability_score: number;
  primary_crop_recommendation: PrimaryCropRecommendation;
  alternative_crop_options: AlternativeCropOption[];
  soil_amendment_plan: SoilAmendmentPlan;
  nutrient_management_schedule: NutrientStage[];
  water_irrigation_strategy: WaterIrrigationStrategy;
  integrated_pest_disease_management: IntegratedPestThreat[];
  financial_and_risk_analysis: FinancialAndRiskAnalysis;
}

export interface CropAdvisoryRecord {
  id: string;
  user_id: string;
  farm_id: string;
  season: string;
  intended_crop?: string;
  farming_objective: string;
  budget_allocated?: number;
  currency: string;
  raw_prompt_payload: Record<string, any>;
  advisory_response: CropAdvisoryPayload;
  overall_suitability_score: number;
  status: 'draft' | 'completed' | 'failed';
  created_at: string;
  farm?: FarmParcel;
}

export interface GenerateAdvisoryInput {
  farm_id: string;
  season: 'Kharif (Monsoon)' | 'Rabi (Winter)' | 'Zaid (Summer)' | 'Spring' | 'Autumn' | 'Year-Round';
  intended_crop?: string;
  farming_objective: 'Maximize Yield' | 'Minimize Cost' | 'Soil Remediation' | 'Organic Certification' | 'Balanced Profitability';
  budget_allocated?: number;
  currency?: string;
  specific_risks?: string;
}
