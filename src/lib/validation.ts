import { z } from "zod";

export const ContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please share your name.")
    .max(80, "Name is a bit long."),
  email: z.string().trim().email("That doesn't look like a valid email."),
  message: z
    .string()
    .trim()
    .min(10, "A few more words, please.")
    .max(2000, "Let's keep it under 2000 characters."),
});

export type ContactInput = z.infer<typeof ContactSchema>;
