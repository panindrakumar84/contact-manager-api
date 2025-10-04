import { z } from "zod";

export const createContactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.email("Invalid email address"),
  phone: z.string().min(1, "Phone is required").max(15),
});

export const updateContactSchema = createContactSchema.partial();
