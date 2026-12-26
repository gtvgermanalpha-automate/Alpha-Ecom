"use client";

import * as React from "react";
import Link from "next/link";
import { useForm, Controller, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Loader2 } from "lucide-react";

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
import { Voices } from "@/components/type/voices";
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
      <div className="flex min-h-[28rem] flex-col items-start justify-center border-y border-line-strong py-16">
        <h2 ref={done} tabIndex={-1} className="display-1 outline-none">
          <Voices text="Thank you. Your request is with our team." />
        </h2>
        <p className="lead mt-7 max-w-[34rem] text-ink-soft">
          We reply within one business day. If you think of anything to add, email us at{" "}
          <a href={`mailto:${email}`} className="text-ink underline decoration-accent-ink underline-offset-4">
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Free consultation request">
      <fieldset className="ask-group min-w-0">
        <legend>About you</legend>
        <Field label="Full name" name="name" required error={errors.name?.message}>
          <Input className="ask-input" autoComplete="name" aria-required="true" {...register("name")} {...aria("name")} />
        </Field>
        <Field label="Email address" name="email" required error={errors.email?.message}>
          <Input className="ask-input" type="email" autoComplete="email" inputMode="email" aria-required="true" {...register("email")} {...aria("email")} />
        </Field>
        <Field label="Company or website" name="company" error={errors.company?.message}>
          <Input className="ask-input" autoComplete="organization" {...register("company")} {...aria("company")} />
        </Field>
        <Field label="Phone" name="phone" error={errors.phone?.message}>
          <Input className="ask-input" type="tel" autoComplete="tel" inputMode="tel" {...register("phone")} {...aria("phone")} />
        </Field>
      </fieldset>

      <fieldset className="ask-group min-w-0">
        <legend>Your project</legend>
        <Field label="What do you need help with?" name="interest" required error={errors.interest?.message}>
          <Controller
            control={control}
            name="interest"
            render={({ field }) => (
              // Radix reports "" when a value is set before its option is in the list; that would
              // drop the service filled in from the link.
              <Select value={field.value} onValueChange={(value) => value && field.onChange(value)}>
                <SelectTrigger className="ask-input" ref={field.ref} onBlur={field.onBlur} aria-required="true" {...aria("interest")}>
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent className="rounded-none">
                  {options.map((o) => (
                    <SelectItem key={o} value={o} className="rounded-none py-3 text-base">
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
                <SelectTrigger className="ask-input" ref={field.ref} onBlur={field.onBlur} {...aria("budget")}>
                  <SelectValue placeholder="Choose a range" />
                </SelectTrigger>
                <SelectContent className="rounded-none">
                  {budgetOptions.map((o) => (
                    <SelectItem key={o} value={o} className="rounded-none py-3 text-base">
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
        >
          <Textarea
            className="ask-input"
            rows={5}
            placeholder="A few lines about your business, your goal and any deadline"
            aria-required="true"
            {...register("message")}
            {...aria("message")}
          />
        </Field>
      </fieldset>

      <details className="ask-more">
        <summary>
          Attach a brief or ask for an NDA
          <span className="acc-mark" aria-hidden />
        </summary>
        <div className="ask-more-body grid gap-6 pt-6">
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
                "flex min-h-24 cursor-pointer items-center border border-transparent bg-wash px-6 py-5 leading-relaxed transition-colors focus-within:border-ink hover:border-ink",
                dragging && "border-accent-ink bg-line",
                fileError && "border-destructive"
              )}
            >
              {file ? (
                <span className="min-w-0 flex-1 truncate font-medium text-ink">{file.name}</span>
              ) : (
                <span className="text-ink-soft">
                  Drop a file here or <span className="text-ink underline decoration-accent-ink underline-offset-4">browse</span>. PDF,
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
                className="mt-1 inline-flex min-h-11 cursor-pointer items-center text-ink-soft underline underline-offset-4 hover:text-ink"
              >
                Remove file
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
                  className="mt-0.5 size-6 rounded-none shadow-none"
                />
              )}
            />
            <Label htmlFor="nda" className="text-base font-normal leading-relaxed text-ink">
              I&apos;d like an NDA before sharing confidential details
            </Label>
          </div>

          <Field label="How did you find us?" name="source">
            <Controller
              control={control}
              name="source"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="ask-input" id="source">
                    <SelectValue placeholder="Choose one" />
                  </SelectTrigger>
                  <SelectContent className="rounded-none">
                    {sourceOptions.map((o) => (
                      <SelectItem key={o} value={o} className="rounded-none py-3 text-base">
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
        <p className="mt-8 flex items-start gap-3 bg-destructive/10 px-5 py-4 leading-relaxed text-[#a32c14]" role="alert">
          <AlertCircle className="mt-1 size-4 shrink-0" aria-hidden />
          <span>
            {problem} Nothing you typed is lost. You can try again, or email{" "}
            <a href={`mailto:${email}`} className="font-semibold underline underline-offset-4">
              {email}
            </a>
            .
          </span>
        </p>
      ) : null}

      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
        <Button type="submit" size="xl" className="w-full max-sm:px-5 sm:w-auto" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            "Request my free consultation"
          )}
        </Button>
        <p className="max-w-[24rem] text-[0.9375rem] leading-relaxed text-ink-soft">
          We use your details only to reply to your enquiry.{" "}
          <Link href="/privacy-policy" className="text-ink underline decoration-accent-ink underline-offset-4">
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

/** One line of the sheet: the question on the left, the answer large beside it. */
function Field({
  label,
  name,
  required,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="ask-row">
      <Label htmlFor={name} className="flex-wrap content-start items-start">
        <span>
          {label}
          {required ? (
            <span className="text-accent-ink" aria-hidden>
              {"\u00a0*"}
            </span>
          ) : null}
        </span>
        {required ? null : (
          <span className="font-normal text-ink-soft">(optional)</span>
        )}
      </Label>
      {children}
      {error ? (
        <div className="ask-error">
          <ErrorLine id={`${name}-error`}>{error}</ErrorLine>
        </div>
      ) : null}
    </div>
  );
}
