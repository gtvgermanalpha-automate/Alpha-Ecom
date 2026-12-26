"use client";

import * as React from "react";
import Link from "next/link";
import { useForm, Controller, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, Check, Loader2, Paperclip, Plus, X } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  ACCEPTED_FILE_EXT,
  contactSchema,
  type ContactValues,
  fileAccepted,
  MAX_FILE_BYTES,
  MAX_FILE_MB,
} from "@/lib/validations";
import { TRAP_FIELD } from "@/lib/spam";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Status = "idle" | "submitting" | "success" | "error";

/** Tell Google Analytics about the form, when it is set up and the visitor agreed to it. */
function track(event: string, params?: Record<string, string>) {
  (window as { gtag?: (...args: unknown[]) => void }).gtag?.("event", event, params);
}

export function ContactForm({
  email,
  interestOptions,
  budgetOptions,
  sourceOptions,
  services,
}: {
  /** Shown as the way out when a message cannot be sent. */
  email: string;
  interestOptions: string[];
  budgetOptions: string[];
  sourceOptions: string[];
  /** Known services, so a link such as /contact?service=amazon fills in the service. */
  services: { slug: string; name: string }[];
}) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      interest: "",
      budget: "",
      source: "",
      message: "",
      nda: false,
    },
  });

  const [status, setStatus] = React.useState<Status>("idle");
  const [problem, setProblem] = React.useState("");
  const [file, setFile] = React.useState<File | null>(null);
  const [fileError, setFileError] = React.useState<string | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [fromService, setFromService] = React.useState<string | null>(null);
  const fileInput = React.useRef<HTMLInputElement>(null);
  const trap = React.useRef<HTMLInputElement>(null);
  const done = React.useRef<HTMLHeadingElement>(null);

  // Came from a service page: that service is already chosen.
  React.useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const service = slug ? services.find((s) => s.slug === slug) : undefined;
    if (!service) return;
    setFromService(service.name);
    setValue("interest", service.name);
  }, [services, setValue]);

  React.useEffect(() => {
    if (status === "success") done.current?.focus();
  }, [status]);

  function handleFile(selected: File | null) {
    setFileError(null);
    setFile(null);
    // Cleared so the same file can be chosen again after it was removed.
    if (fileInput.current) fileInput.current.value = "";
    if (!selected) return;
    if (!fileAccepted(selected)) return setFileError("Please attach a PDF, DOC or DOCX file.");
    if (selected.size > MAX_FILE_BYTES) return setFileError(`The file must be under ${MAX_FILE_MB} MB.`);
    setFile(selected);
  }

  async function onSubmit(values: ContactValues) {
    setStatus("submitting");
    try {
      const fd = new FormData();
      Object.entries(values).forEach(([key, value]) => fd.append(key, String(value ?? "")));
      fd.append(TRAP_FIELD, trap.current?.value ?? "");
      if (file) fd.append("file", file);

      const res = await fetch("/api/contact", { method: "POST", body: fd });
      if (!res.ok) {
        const answer = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(answer?.error || "We couldn't send your message right now.");
      }
      track("generate_lead", { service: values.interest });
      setStatus("success");
      reset();
      setFile(null);
    } catch (e) {
      // A failed connection throws the browser's own wording, which says little to a visitor.
      setProblem(e instanceof TypeError ? "We couldn't reach the server. Please check your connection." : (e as Error).message);
      setStatus("error");
    }
  }

  /** Links a field to its error message for screen readers. */
  const aria = (name: FieldPath<ContactValues>) => ({
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  if (status === "success") {
    return (
      <div className="flex min-h-[28rem] flex-col items-start justify-center rounded-3xl border border-line bg-surface p-8 sm:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-accent-fill text-white">
          <Check className="size-6" strokeWidth={2.5} aria-hidden />
        </span>
        <h2 ref={done} tabIndex={-1} className="display-3 mt-7 text-ink outline-none">
          Thank you. Your request is with our team.
        </h2>
        <p className="mt-3 max-w-md leading-relaxed text-ink-soft">
          We reply within one business day. If you think of anything to add, email us at{" "}
          <a href={`mailto:${email}`} className="font-semibold text-accent-ink underline underline-offset-4">
            {email}
          </a>
          .
        </p>
        <Button className="mt-8" variant="outline" onClick={() => setStatus("idle")}>
          Send another request
        </Button>
      </div>
    );
  }

  const options = fromService && !interestOptions.includes(fromService) ? [fromService, ...interestOptions] : interestOptions;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Free consultation request"
      className="rounded-3xl border border-line bg-surface p-6 shadow-raise sm:p-9"
    >
      <fieldset className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <legend className="mb-5 text-lg font-semibold tracking-tight text-ink">About you</legend>
        <Field label="Full name" name="name" required error={errors.name?.message}>
          <Input autoComplete="name" aria-required="true" {...register("name")} {...aria("name")} />
        </Field>
        <Field label="Email address" name="email" required error={errors.email?.message}>
          <Input type="email" autoComplete="email" inputMode="email" aria-required="true" {...register("email")} {...aria("email")} />
        </Field>
        <Field label="Company or website" name="company" error={errors.company?.message}>
          <Input autoComplete="organization" {...register("company")} {...aria("company")} />
        </Field>
        <Field label="Phone" name="phone" error={errors.phone?.message}>
          <Input type="tel" autoComplete="tel" inputMode="tel" {...register("phone")} {...aria("phone")} />
        </Field>
      </fieldset>

      <fieldset className="mt-9 grid gap-x-5 gap-y-6 border-t border-line pt-8 sm:grid-cols-2">
        <legend className="float-left mb-0 w-full text-lg font-semibold tracking-tight text-ink sm:col-span-2">Your project</legend>
        <Field label="What do you need help with?" name="interest" required error={errors.interest?.message}>
          <Controller
            control={control}
            name="interest"
            render={({ field }) => (
              // Radix reports "" when a value is set before its option is in the list; that would
              // drop the service filled in from the link.
              <Select value={field.value} onValueChange={(value) => value && field.onChange(value)}>
                <SelectTrigger ref={field.ref} onBlur={field.onBlur} aria-required="true" {...aria("interest")}>
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  {options.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Field label="Budget" name="budget" error={errors.budget?.message}>
          <Controller
            control={control}
            name="budget"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger ref={field.ref} onBlur={field.onBlur} {...aria("budget")}>
                  <SelectValue placeholder="Choose a range" />
                </SelectTrigger>
                <SelectContent>
                  {budgetOptions.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Field
          label="What would you like to achieve?"
          name="message"
          required
          error={errors.message?.message}
          className="sm:col-span-2"
        >
          <Textarea
            rows={5}
            placeholder="A few lines about your business, your goal and any deadline"
            aria-required="true"
            {...register("message")}
            {...aria("message")}
          />
        </Field>
      </fieldset>

      <details className="group/more mt-6 rounded-2xl border border-line px-5 open:pb-5">
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2.5 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
          <Plus className="size-4 text-accent-ink transition-transform duration-200 group-open/more:rotate-45" aria-hidden />
          Attach a brief or ask for an NDA
        </summary>
        <div className="grid gap-5 pt-2">
          <div>
            <label
              htmlFor="file"
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                handleFile(e.dataTransfer.files?.[0] ?? null);
              }}
              className={cn(
                "flex min-h-16 cursor-pointer items-center gap-3.5 rounded-xl border border-dashed border-line-strong px-4 py-3 text-sm transition-colors focus-within:border-accent-ink hover:border-accent-ink",
                dragging && "border-accent-ink bg-wash",
                fileError && "border-destructive"
              )}
            >
              <Paperclip className="size-4 shrink-0 text-accent-ink" aria-hidden />
              {file ? (
                <span className="min-w-0 flex-1 truncate font-medium text-ink">{file.name}</span>
              ) : (
                <span className="text-ink-soft">
                  Drop a file here or <span className="font-semibold text-accent-ink underline underline-offset-4">browse</span>. PDF,
                  DOC or DOCX, up to {MAX_FILE_MB} MB.
                </span>
              )}
              <input
                ref={fileInput}
                id="file"
                type="file"
                accept={ACCEPTED_FILE_EXT}
                aria-describedby={fileError ? "file-error" : undefined}
                className="sr-only"
                onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
              />
            </label>
            {file ? (
              <button
                type="button"
                onClick={() => handleFile(null)}
                className="mt-2 inline-flex min-h-8 cursor-pointer items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
              >
                <X className="size-3.5" aria-hidden /> Remove file
              </button>
            ) : null}
            {fileError ? <ErrorLine id="file-error">{fileError}</ErrorLine> : null}
          </div>

          <div className="flex items-start gap-3">
            <Controller
              control={control}
              name="nda"
              render={({ field }) => (
                <Checkbox
                  id="nda"
                  checked={field.value}
                  onCheckedChange={(v) => field.onChange(v === true)}
                  className="mt-0.5"
                />
              )}
            />
            <Label htmlFor="nda" className="font-medium leading-relaxed text-ink-soft">
              I&apos;d like an NDA before sharing confidential details
            </Label>
          </div>

          <Field label="How did you find us?" name="source">
            <Controller
              control={control}
              name="source"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="source">
                    <SelectValue placeholder="Choose one" />
                  </SelectTrigger>
                  <SelectContent>
                    {sourceOptions.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </Field>
        </div>
      </details>

      {/* Hidden from people and from screen readers; see lib/spam. */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>
          Leave this empty
          <input ref={trap} name={TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" ? (
        <p className="mt-6 flex items-start gap-2.5 rounded-xl bg-destructive/10 px-4 py-3.5 text-sm leading-relaxed text-[#a32c14]" role="alert">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>
            {problem} Nothing you typed is lost. You can try again, or email{" "}
            <a href={`mailto:${email}`} className="font-semibold underline underline-offset-4">
              {email}
            </a>
            .
          </span>
        </p>
      ) : null}

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
        <Button type="submit" size="xl" className="w-full sm:w-auto" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Request my free consultation
              <ArrowRight className="size-4" aria-hidden />
            </>
          )}
        </Button>
        <p className="text-sm leading-relaxed text-ink-soft">
          We use your details only to reply to your enquiry.{" "}
          <Link href="/privacy-policy" className="font-medium text-accent-ink underline underline-offset-4">
            Privacy policy
          </Link>
        </p>
      </div>
    </form>
  );
}

function ErrorLine({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="flex items-start gap-1.5 text-sm text-[#a32c14]" role="alert">
      <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden /> {children}
    </p>
  );
}

function Field({
  label,
  name,
  required,
  error,
  className,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={name} className="text-ink">
        {label}
        {required ? (
          <span className="text-accent-ink" aria-hidden>
            *
          </span>
        ) : (
          <span className="font-normal text-ink-soft">(optional)</span>
        )}
      </Label>
      {children}
      {error ? <ErrorLine id={`${name}-error`}>{error}</ErrorLine> : null}
    </div>
  );
}
