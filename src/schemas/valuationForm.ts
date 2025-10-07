import { z } from 'zod';

export const valuationSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters'),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number'),
  address: z
    .string()
    .min(5, 'Please select an address from the suggestions'),
  // Google Places place_id
  placeId: z.string().optional(),
  bedrooms: z
    .number()
    .min(1, 'Select at least 1 bedroom')
    .max(10, 'Maximum 10 bedrooms'),
  bathrooms: z
    .number()
    .min(1, 'Select at least 1 bathroom')
    .max(10, 'Maximum 10 bathrooms'),
  propertyType: z.enum(['single_family', 'condo', 'townhouse', 'multi_family']),
  timeline: z
    .enum(['0-3', '3-6', '6-12', '12+'])
    .describe('When are you planning to sell?'),
  whatsappOptIn: z.boolean().default(true),
});

export type ValuationFormData = z.infer<typeof valuationSchema>;