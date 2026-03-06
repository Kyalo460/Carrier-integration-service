import { z } from "zod";

export const addressSchema = z.object({
  city: z.string().min(1),
  postalCode: z.string().min(1),
  country: z.string().length(2),
});

export const packageSchema = z.object({
  weight: z.number().positive(),
  length: z.number().positive(),
  width: z.number().positive(),
  height: z.number().positive(),
});

export const rateRequestSchema = z.object({
  origin: addressSchema,
  destination: addressSchema,
  package: packageSchema,
  serviceLevel: z.string().optional(),
});
