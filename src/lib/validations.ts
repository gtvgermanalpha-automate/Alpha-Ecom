import { z } from "zod";

/** Shared contact form schema — used by the client form and the API route. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "That name is a little too long"),
  email: z.string().trim().email("Please enter a valid email address"),
  // Optional: checked only when something is typed.
  phone: z
    .string()
    .trim()
    .max(24, "That number is too long")
    .regex(/^(?:[0-9+()\-.\s]{7,})?$/, "Please check the number: digits and + ( ) - only"),
  company: z.string().trim().max(80).optional().or(z.literal("")),
  interest: z.string().trim().min(1, "Please choose a service").max(120),
  budget: z.string().trim().max(60).optional().or(z.literal("")),
  source: z.string().trim().max(60).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please add a few more details (10+ characters)")
    .max(2000, "Please keep it under 2000 characters"),
  nda: z.boolean().optional().default(false),
});

export type ContactValues = z.infer<typeof contactSchema>;

/** Client-side constraints for the optional file attachment. */
// The host refuses requests above 4.5 MB before they reach the site, so the limit sits under that.
export const MAX_FILE_MB = 4;
export const MAX_FILE_BYTES = MAX_FILE_MB * 1024 * 1024;
export const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
export const ACCEPTED_FILE_EXT = ".pdf,.doc,.docx";

/** Some systems send no type for Word files; the file's extension decides then. */
export const fileAccepted = (file: { type: string; name: string }) =>
  file.type ? ACCEPTED_FILE_TYPES.includes(file.type) : /\.(pdf|docx?)$/i.test(file.name);
