"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { useForm } from "react-hook-form";

import { cn } from "@/lib/utils";
import { ACCEPTED_FILE_EXT, ACCEPTED_FILE_TYPES, contactSchema, type ContactValues, MAX_FILE_BYTES } from "@/lib/validations";
import { Button } from "@/components/ui/button";

type Status = "idle" | "submitting" | "success" | "error";
type Props = { interests: string[]; budgets: string[]; sources: string[]; email: string };

const empty = { name: "", email: "", phone: "", company: "", interest: "", budget: "", source: "", message: "", nda: false };

export function ContactForm({ interests, budgets, sources, email }: Props) {
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), defaultValues: empty });
  const [status, setStatus] = React.useState<Status>("idle");
  const [file, setFile] = React.useState<File | null>(null);
  const [fileError, setFileError] = React.useState("");
  const done = React.useRef<HTMLHeadingElement>(null);
  const interest = watch("interest");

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
    if (next.size > MAX_FILE_BYTES) return setFileError("This file is over 10 MB. Choose a smaller one.");
    if (!ACCEPTED_FILE_TYPES.includes(next.type)) return setFileError("Choose a PDF, DOC or DOCX file.");
    setFile(next);
  }

  async function onSubmit(values: ContactValues) {
    setStatus("submitting");
    try {
      const data = new FormData();
      Object.entries(values).forEach(([key, value]) => data.append(key, String(value)));
      if (file) data.append("file", file);
      const res = await fetch("/api/contact", { method: "POST", body: data });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset(empty);
      setFile(null);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="panel panel-lift settle p-8 sm:p-12">
        <h2 ref={done} tabIndex={-1} className="t-h2 outline-none">Your message is with us</h2>
        <p className="t-lead mt-4 max-w-[42ch] text-body">We reply within one business day, from Monday to Friday.</p>
        <Button look="ink" className="mt-8" onClick={() => setStatus("idle")}>Send another message</Button>
      </div>
    );
  }

  const field = (name: keyof ContactValues) => ({
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="panel panel-lift grid gap-x-5 gap-y-6 p-5 sm:grid-cols-2 sm:p-9">
      <fieldset className="sm:col-span-2" aria-describedby={errors.interest ? "interest-error" : undefined}>
        <legend className="mb-3 font-[540]">What do you need help with?</legend>
        <div className="flex flex-wrap gap-2">
          {interests.map((o) => (
            <label key={o} className={cn("flex min-h-11 cursor-pointer items-center rounded-md px-4 text-[0.9375rem] font-[500] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-volt", interest === o ? "bg-ink text-white" : "bg-mist hover:bg-volt-soft")}>
              <input type="radio" value={o} className="sr-only" {...register("interest")} />
              {o}
            </label>
          ))}
        </div>
        <Problem id="interest" text={errors.interest?.message} />
      </fieldset>

      <Field label="Your name" name="name" error={errors.name?.message}><input className="field" autoComplete="name" {...field("name")} /></Field>
      <Field label="Email" name="email" error={errors.email?.message}><input className="field" type="email" autoComplete="email" {...field("email")} /></Field>
      <Field label="Phone" name="phone" error={errors.phone?.message}><input className="field" type="tel" autoComplete="tel" {...field("phone")} /></Field>
      <Field label="Company or store" name="company" optional error={errors.company?.message}><input className="field" autoComplete="organization" {...field("company")} /></Field>
      <Field label="Monthly budget" name="budget" error={errors.budget?.message}>
        <select className="field" {...field("budget")}><option value="">Choose a range</option>{budgets.map((o) => <option key={o}>{o}</option>)}</select>
      </Field>
      <Field label="How did you find us?" name="source" optional>
        <select className="field" {...field("source")}><option value="">Choose one</option>{sources.map((o) => <option key={o}>{o}</option>)}</select>
      </Field>
      <Field label="What do you sell, where, and what takes too long?" name="message" error={errors.message?.message} className="sm:col-span-2">
        <textarea className="field min-h-36" rows={5} {...field("message")} />
      </Field>

      <div className="sm:col-span-2">
        <label htmlFor="file" className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 rounded-[7px] bg-paper px-4 py-3.5 transition-colors hover:bg-volt-soft has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-volt">
          <span className="font-[540]">{file ? file.name : "Attach a brief"}</span>
          <span className="t-small text-body">{file ? "Choose another file" : "Optional. PDF, DOC or DOCX, up to 10 MB"}</span>
          <input key={file ? "has" : "none"} id="file" type="file" accept={ACCEPTED_FILE_EXT} className="sr-only" aria-describedby={fileError ? "file-error" : undefined} onChange={(e) => pickFile(e.target.files?.[0] ?? null)} />
        </label>
        {file ? <button type="button" onClick={() => pickFile(null)} className="wire t-small mt-3">Remove the file</button> : null}
        <Problem id="file" text={fileError} />
      </div>

      <label className="flex cursor-pointer items-start gap-3 sm:col-span-2">
        <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[var(--volt)]" {...register("nda")} />
        <span className="t-small text-body">I&apos;d like to sign an NDA before sharing details.</span>
      </label>

      <div className="sm:col-span-2">
        {status === "error" ? (
          <p role="alert" className="mb-5 rounded-[7px] bg-[#fdebe8] px-4 py-3.5 text-[#8f1f10]">
            Your message was not sent. Please try again, or email us at <a href={`mailto:${email}`} className="font-[560] underline underline-offset-2">{email}</a>.
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Sending your message" : "Send message"}</Button>
          <p className="t-note max-w-[34ch] text-body">We use your details only to reply. See our <a href="/privacy-policy" className="underline underline-offset-2">Privacy Policy</a>.</p>
        </div>
      </div>
    </form>
  );
}

function Problem({ id, text }: { id: string; text?: string }) {
  return text ? <p id={`${id}-error`} role="alert" className="t-small mt-2 text-alert">{text}</p> : null;
}

function Field({ label, name, optional, error, className, children }: { label: string; name: string; optional?: boolean; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block font-[540]">{label}{optional ? <span className="font-normal text-body"> (optional)</span> : null}</label>
      {children}
      <Problem id={name} text={error} />
    </div>
  );
}
