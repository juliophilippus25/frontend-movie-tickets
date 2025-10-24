import { z } from "zod";

export const authSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["customer", "admin"]),
});

export const loginSchema = authSchema.omit({ name: true });

export type LoginValues = z.infer<typeof loginSchema>;
