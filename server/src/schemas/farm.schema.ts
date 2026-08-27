import { z } from 'zod';

export const CreateFarmSchema = z.object({
  name: z.string().min(2, "Farm name must be at least 2 characters").max(100),
  area: z.coerce.number().positive("Area must be a positive number"),
  area_unit: z.enum(['acres', 'hectares']).default('acres'),
  latitude: z.coerce.number().min(-90).max(90),
  longitude: z.coerce.number().min(-180).max(180),
  elevation_meters: z.coerce.number().optional(),
  soil_type: z.enum(['Clay', 'Sandy', 'Silty', 'Peaty', 'Chalky', 'Loamy', 'Black Cotton', 'Red Laterite', 'Alluvial']),
  soil_ph: z.coerce.number().min(0).max(14, "pH must be between 0 and 14"),
  organic_carbon_percent: z.coerce.number().min(0).max(100).optional().default(0.8),
  nitrogen_ppm: z.coerce.number().nonnegative(),
  phosphorus_ppm: z.coerce.number().nonnegative(),
  potassium_ppm: z.coerce.number().nonnegative(),
  electrical_conductivity: z.coerce.number().nonnegative().optional().default(1.2),
  irrigation_source: z.string().min(2),
  water_quality: z.enum(['fresh', 'moderate', 'brackish']).default('fresh')
});

export const UpdateFarmSchema = CreateFarmSchema.partial();

export type CreateFarmInput = z.infer<typeof CreateFarmSchema>;
export type UpdateFarmInput = z.infer<typeof UpdateFarmSchema>;
