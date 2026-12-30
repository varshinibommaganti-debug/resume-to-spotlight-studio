import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please write a message").max(2000),
  // Hidden field a person leaves empty.
  trap: z.string().max(200).default(""),
});
export type ContactInput = z.input<typeof contactSchema>;
