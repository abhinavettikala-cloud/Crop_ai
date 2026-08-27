import { z } from 'zod';

export const GenerateAdvisorySchema = z.object({
  farm_id: z.string().uuid("Invalid Farm UUID"),
  season: z.enum(['Kharif (Monsoon)', 'Rabi (Winter)', 'Zaid (Summer)', 'Spring', 'Autumn', 'Year-Round']),
  intended_crop: z.string().max(100).optional(),
  farming_objective: z.enum(['Maximize Yield', 'Minimize Cost', 'Soil Remediation', 'Organic Certification', 'Balanced Profitability']),
  budget_allocated: z.coerce.number().positive().optional(),
  currency: z.string().length(3).default('USD'),
  specific_risks: z.string().max(500).optional()
});

export type GenerateAdvisoryInput = z.infer<typeof GenerateAdvisorySchema>;
