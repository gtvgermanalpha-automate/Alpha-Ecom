import { z } from "zod";

import { CONTACT_RULES } from "@/lib/contact-rules";

const field = (name: keyof typeof CONTACT_RULES) =>
  CONTACT_RULES[name].reduce<z.ZodType<string, z.ZodTypeDef, string>>(
    (schema, [ok, message]) => schema.refine(ok, message),
    z.string().trim()
  );

/** Server only: the browser checks the same rules without zod (see contact-rules.ts). */
export const contactSchema = z.object({
  name: field("name"),
  email: field("email"),
  phone: field("phone"),
  company: field("company"),
  interest: field("interest"),
  budget: field("budget"),
  source: field("source"),
  message: field("message"),
  nda: z.boolean().optional().default(false),
});
