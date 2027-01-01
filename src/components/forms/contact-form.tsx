"use client";

import "@/styles/company.css";

import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { type Control, useForm, useWatch } from "react-hook-form";

import { ACCEPTED_FILE_EXT, contactSchema, type ContactValues, fileAccepted, MAX_FILE_BYTES, MAX_FILE_MB } from "@/lib/validations";
import { Tick } from "@/components/forms/tick";
import { ParcelLabel } from "@/components/shared/parcel-label";
import { Button } from "@/components/ui/button";
import { TRAP_FIELD } from "@/lib/spam";

type Status = "idle" | "submitting" | "success" | "error";
type Props = { interests: string[]; budgets: string[]; sources: string[]; email: string; children?: React.ReactNode };

const empty = { name: "", email: "", phone: "", company: "", interest: "", budget: "", source: "", message: "", nda: false };
const needed = ["interest", "name", "email", "phone", "budget", "message"] as const;

/** What has been typed so far, written onto a courier label. */
function LivingLabel({ control, className }: { control: Control<ContactValues>; className?: string }) {
  const v = { ...empty, ...useWatch({ control }) };
  const done = needed.filter((k) => contactSchema.shape[k].safeParse(v[k]).success).length;
  return <RequestLabel values={v} done={done} className={className} />;
}

function RequestLabel({ values: v, done, stamp, className }: { values: Partial<ContactValues>; done: number; stamp?: string; className?: string }) {
  return (
    <div aria-hidden className={className}>
      <ParcelLabel
        from={{ name: "From", value: v.name, hint: "Your name" }}
        fromNote={v.company || v.email || "Your store"}
        lines={[
          { name: "Contents", value: v.interest, hint: "What you need" },
          { name: "Monthly budget", value: v.budget, hint: "A range is fine" },
        ]}
        done={done / needed.length}
        status={stamp ? "Sent" : done === needed.length ? "Ready to send" : `${done} of ${needed.length} filled in`}
        stamp={stamp}
      />
    </div>
  );
}

/**
 * The brief, with a courier label beside it that fills in as the visitor types. `children` is the
 * text that stands above the label on wide screens.
 */
export function ContactForm({ interests, budgets, sources, email, children }: Props) {
  const { register, handleSubmit, reset, setValue, control, formState: { errors } } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), defaultValues: empty });
  const trap = React.useRef<HTMLInputElement>(null);
  const [status, setStatus] = React.useState<Status>("idle");
  const [file, setFile] = React.useState<File | null>(null);
  const [fileError, setFileError] = React.useState("");
  const done = React.useRef<HTMLHeadingElement>(null);
  /** A copy for the stamped label, since the form is emptied once it is sent. */
  const [sent, setSent] = React.useState<ContactValues | null>(null);

  // The closing section of other pages passes the chosen need along in the address.
  React.useEffect(() => {
    const need = new URLSearchParams(window.location.search).get("need");
    if (need && interests.includes(need)) setValue("interest", need);
  }, [interests, setValue]);

  React.useEffect(() => {
    if (status === "success") done.current?.focus();
  }, [status]);

  function pickFile(next: File | null) {
    setFileError("");
    setFile(null);
    if (!next) return;
    if (next.size > MAX_FILE_BYTES) return setFileError(`This file is over ${MAX_FILE_MB} MB. Choose a smaller one.`);
    if (!fileAccepted(next)) return setFileError("Choose a PDF, DOC or DOCX file.");
    setFile(next);
  }

  async function onSubmit(values: ContactValues) {
    setStatus("submitting");
    try {
      const data = new FormData();
      Object.entries(values).forEach(([key, value]) => data.append(key, String(value)));
      if (file) data.append("file", file);
      data.append(TRAP_FIELD, trap.current?.value ?? "");
      const res = await fetch("/api/contact", { method: "POST", body: data });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset(empty);
      setFile(null);
    } catch {
      setStatus("error");
    }
  }

  const field = (name: keyof ContactValues) => ({
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  const success = status === "success";

  return (
    <div className="grid items-start gap-x-12 gap-y-10 lg:grid-cols-12 xl:gap-x-20">
      <div className="lg:sticky lg:top-24 lg:col-span-5">
        {success && sent ? (
          <RequestLabel values={sent} done={needed.length} stamp="With us" className="max-w-[27rem] lg:-rotate-2" />
        ) : (
          <LivingLabel control={control} className="max-w-[27rem] -rotate-2 max-lg:hidden" />
        )}
        <div className={success ? "mt-10" : "lg:mt-10"}>{children}</div>
      </div>

      {success ? (
        <div className="settle rounded-[var(--round)] bg-stone p-7 text-ink on-stone sm:p-12 lg:col-span-7">
          <h2 ref={done} tabIndex={-1} className="t-d2 outline-none">Your message is with us</h2>
          <p className="t-lead mt-5 max-w-[42ch] font-[450]">We reply within one business day, from Monday to Friday.</p>
          <Button look="ink" className="mt-9" onClick={() => setStatus("idle")}>Send another message</Button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit((values) => {
            setSent(values);
            return onSubmit(values);
          })}
          noValidate
          className="grid gap-x-5 gap-y-6 rounded-[var(--round)] bg-white p-5 text-ink sm:grid-cols-2 sm:p-9 lg:col-span-7 lg:p-12"
        >
          {/* Hidden from people; see lib/spam. */}
          <div className="absolute -left-[9999px]" aria-hidden><input ref={trap} name={TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" /></div>
          <Choices legend="What do you need help with?" name="interest" options={interests} input={register("interest")} error={errors.interest?.message} />
          <Rule />
          <Field label="Your name" name="name" error={errors.name?.message}><input className="field" autoComplete="name" {...field("name")} /></Field>
          <Field label="Email" name="email" error={errors.email?.message}><input className="field" type="email" autoComplete="email" {...field("email")} /></Field>
          <Field label="Phone" name="phone" error={errors.phone?.message}><input className="field" type="tel" autoComplete="tel" {...field("phone")} /></Field>
          <Field label="Company or store" name="company" optional error={errors.company?.message}><input className="field" autoComplete="organization" {...field("company")} /></Field>
          <Rule />
          <Choices legend="Monthly budget" name="budget" options={budgets} input={register("budget")} error={errors.budget?.message} />
          <Rule />
          <Field big label="What do you sell, where, and what takes too long?" name="message" error={errors.message?.message} className="sm:col-span-2">
            <textarea className="field min-h-40" rows={5} {...field("message")} />
          </Field>
          <Field label="How did you find us?" name="source" optional>
            <select className="field" {...field("source")}><option value="">Choose one</option>{sources.map((o) => <option key={o}>{o}</option>)}</select>
          </Field>
          <div>
            <p className="mb-2 font-[540]" aria-hidden>A file <span className="font-normal text-body">(optional)</span></p>
            <label htmlFor="file" className="flex min-h-14 cursor-pointer flex-col justify-center rounded-2xl bg-mist px-4 py-2 leading-snug transition-colors hover:bg-stone-soft has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--strong)]">
              <span className="max-w-full truncate font-[540]">{file ? file.name : "Attach a brief"}</span>
              <span className="t-note text-body">{file ? "Choose another file" : `PDF, DOC or DOCX, up to ${MAX_FILE_MB} MB`}</span>
              <input key={file ? "has" : "none"} id="file" type="file" accept={ACCEPTED_FILE_EXT} className="sr-only" aria-describedby={fileError ? "file-error" : undefined} onChange={(e) => pickFile(e.target.files?.[0] ?? null)} />
            </label>
            {file ? <button type="button" onClick={() => pickFile(null)} className="wire t-small mt-3">Remove the file</button> : null}
            <Problem id="file" text={fileError} />
          </div>

          <label className="flex min-h-6 cursor-pointer items-start gap-3 sm:col-span-2">
            <input type="checkbox" className="size-6 shrink-0 accent-[var(--stone)]" {...register("nda")} />
            <span className="t-small text-body">I&apos;d like to sign an NDA before sharing details.</span>
          </label>

          <LivingLabel control={control} className="mt-2 max-w-[27rem] rounded-[1.5rem] shadow-[0_0_0_1px_var(--line)] sm:col-span-2 lg:hidden" />

          <div className="mt-2 sm:col-span-2">
            {status === "error" ? (
              <p role="alert" className="mb-5 rounded-2xl bg-[#fdebe8] px-5 py-4 text-[#8f1f10]">
                Your message was not sent. Please try again, or email us at <a href={`mailto:${email}`} className="font-[560] underline underline-offset-2">{email}</a>.
              </p>
            ) : null}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button type="submit" disabled={status === "submitting"} className="min-h-16 px-10 text-[1.125rem] max-sm:w-full">{status === "submitting" ? "Sending your message" : "Send message"}</Button>
              <p className="t-note max-w-[34ch] text-body">We use your details only to reply. See our <a href="/privacy-policy" className="underline underline-offset-2">Privacy Policy</a>.</p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

const Rule = () => <hr className="my-2 border-line sm:col-span-2" />;

/** One answer out of a few, as large round choices. */
function Choices({ legend, name, options, input, error }: { legend: string; name: string; options: string[]; input: React.ComponentProps<"input">; error?: string }) {
  return (
    <fieldset className="min-w-0 sm:col-span-2" aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="t-h3 mb-4 font-display">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="pick">
            <input type="radio" value={o} className="sr-only" {...input} />
            <Tick />
            {o}
          </label>
        ))}
      </div>
      <Problem id={name} text={error} />
    </fieldset>
  );
}

function Problem({ id, text }: { id: string; text?: string }) {
  return text ? <p id={`${id}-error`} role="alert" className="t-small mt-2 text-alert">{text}</p> : null;
}

function Field({ label, name, optional, big, error, className, children }: { label: string; name: string; optional?: boolean; /** Sets the label as large as a group heading. */ big?: boolean; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={name} className={big ? "t-h3 mb-4 block font-display font-[500]" : "mb-2 block font-[540]"}>{label}{optional ? <span className="font-normal text-body"> (optional)</span> : null}</label>
      {children}
      <Problem id={name} text={error} />
    </div>
  );
}
