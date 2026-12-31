"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, Check, Copy, Loader2 } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.string().trim().email("Enter a valid email."),
  subject: z.string().trim().min(3, "Add a subject."),
  message: z.string().trim().min(10, "Write at least 10 characters."),
  _gotcha: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const formspreeEndpoint = portfolioConfig.contact.formspreeEndpoint.trim();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", _gotcha: "" },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.socials.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitState({ status: "idle", message: "" });

    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("subject", data.subject);
      formData.append("message", data.message);
      formData.append("_gotcha", data._gotcha ?? "");

      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      const json = await res.json().catch(() => null);
      if (!res.ok) {
        const msg =
          json?.errors?.map((e: { message?: string }) => e.message).filter(Boolean).join(", ") ||
          "Could not send message. Please email directly.";
        setSubmitState({ status: "error", message: msg });
        return;
      }

      reset();
      setSubmitState({
        status: "success",
        message: "Message sent. Thanks for reaching out.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: `Network error. Please email ${portfolioConfig.socials.email}.`,
      });
    }
  };

  const inputClass =
    "w-full rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-soft)] focus:outline-none transition-colors";

  return (
    <section
      id="contact"
      className="max-w-[1120px] mx-auto px-5 sm:px-8 py-16 sm:py-24 border-t border-[var(--border)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
        <div className="md:col-span-5">
          <SectionHeader index="07" label="Contact" title="Get in touch" className="mb-4" />
          <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed max-w-[34ch]">
            Open to internships, collaborations, and conversations around data science and AI.
          </p>

          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${portfolioConfig.socials.email}`}
                className="text-[var(--ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--ink)]"
              >
                {portfolioConfig.socials.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email"
                className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="flex flex-wrap gap-5 pt-2 text-[13px] text-[var(--ink-secondary)]">
              <a
                href={portfolioConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              {portfolioConfig.socials.github && (
                <a
                  href={portfolioConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
                >
                  GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              <a
                href={portfolioConfig.personal.resumeUrl}
                download={portfolioConfig.personal.resumeFilename}
                className="hover:text-[var(--ink)]"
              >
                Resume ↓
              </a>
            </div>
          </div>
        </div>

        <form
          action={formspreeEndpoint || undefined}
          method="POST"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="md:col-span-7 space-y-4"
        >
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: "none" }}
            {...register("_gotcha")}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] text-[var(--ink-muted)] mb-1.5"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Your name"
                {...register("name")}
                className={inputClass}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name.message}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] text-[var(--ink-muted)] mb-1.5"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                className={inputClass}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block font-mono text-[11px] text-[var(--ink-muted)] mb-1.5"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              placeholder="What is this about?"
              {...register("subject")}
              className={inputClass}
            />
            {errors.subject && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-[11px] text-[var(--ink-muted)] mb-1.5"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              placeholder="Write your message..."
              {...register("message")}
              className={`${inputClass} resize-none`}
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--ink)] text-[var(--bg)] px-5 py-2.5 text-sm font-medium hover:opacity-88 transition-opacity cursor-pointer disabled:opacity-50"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isSubmitting ? "Sending..." : "Send message"}
            </button>

            {submitState.status === "success" && (
              <p className="text-sm text-[#2E6242] dark:text-[#8DCBA4]">{submitState.message}</p>
            )}
            {submitState.status === "error" && (
              <p className="text-sm text-red-600 dark:text-red-400">{submitState.message}</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
