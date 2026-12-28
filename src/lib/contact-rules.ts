/*
  What the contact form accepts, in one place and without a library: the form in the browser and
  the server's schema (lib/validations.ts) both read it, so they always give the same answer.
*/

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  budget: string;
  source: string;
  message: string;
  nda: boolean;
};

type TextField = Exclude<keyof ContactValues, "nda">;

export const EMAIL = /^(?!\.)(?!.*\.\.)[a-z0-9_'+\-.]*[a-z0-9_+-]@(?:[a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i;
export const PHONE = /^(?:[0-9+()\-.\s]{7,})?$/;

/** The first rule a field breaks is the message shown under it. */
export const CONTACT_RULES: Record<TextField, [ok: (value: string) => boolean, message: string][]> = {
  name: [
    [(v) => v.length >= 2, "Please enter your full name"],
    [(v) => v.length <= 80, "That name is a little too long"],
  ],
  email: [[(v) => EMAIL.test(v), "Please enter a valid email address"]],
  // Optional: checked only when something is typed.
  phone: [
    [(v) => v.length <= 24, "That number is too long"],
    [(v) => PHONE.test(v), "Please check the number: digits and + ( ) - only"],
  ],
  company: [[(v) => v.length <= 80, "Please keep it under 80 characters"]],
  interest: [
    [(v) => v.length >= 1, "Please choose a service"],
    [(v) => v.length <= 120, "That service name is too long"],
  ],
  budget: [[(v) => v.length <= 60, "Please choose a range from the list"]],
  source: [[(v) => v.length <= 60, "Please choose one from the list"]],
  message: [
    [(v) => v.length >= 10, "Please add a few more details (10+ characters)"],
    [(v) => v.length <= 2000, "Please keep it under 2000 characters"],
  ],
};

/** The message for a value, or undefined when it is fine. */
export function contactProblem(field: TextField, value: string): string | undefined {
  const text = value.trim();
  return CONTACT_RULES[field].find(([ok]) => !ok(text))?.[1];
}

/** Limits for the optional file. The host refuses requests above 4.5 MB before they reach the site. */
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
