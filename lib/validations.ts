import { z } from 'zod';

export const leadSchema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  course: z.string().min(1, 'Please select a course'),
  branch: z.string().min(1, 'Please select a branch'),
  source: z.string().optional(),
});

export type LeadFormData = z.infer<typeof leadSchema>;
