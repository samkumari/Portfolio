"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please add a short subject."),
  message: z.string().trim().min(10, "Message should be at least 10 characters."),
  _gotcha: z.string().optional(), // Formspree honeypot spam protection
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
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitState({ status: "idle", message: "" });

    // Ignore bots that fill the hidden honeypot field
    if (data._gotcha) return;

    if (!formspreeEndpoint) {
      setSubmitState({
        status: "error",
        message: `Formspree endpoint is not configured yet. Add NEXT_PUBLIC_FORMSPREE_ENDPOINT (or set contact.formspreeEndpoint in src/data/portfolio.ts), or email ${portfolioConfig.socials.email} directly.`,
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("subject", data.subject);
      formData.append("message", data.message);
      formData.append("_gotcha", "");

      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const json = await res.json().catch(() => null);

      if (!res.ok) {
        const errorDetail =
          json?.errors?.map((e: { message?: string }) => e.message).filter(Boolean).join(", ") ||
          "Unable to send your message right now. Please try emailing directly.";
        setSubmitState({
          status: "error",
          message: errorDetail,
        });
        return;
      }

      reset();
      setSubmitState({
        status: "success",
        message: "Thank you! Your message has been sent successfully. I'll get back to you soon.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: `Network error while submitting. Please email me directly at ${portfolioConfig.socials.email}.`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#251B31] dark:bg-[#0D0912] text-[#F6F3FB] border-t border-white/10 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[480px] rounded-full bg-[#7954C7]/18 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[380px] h-[380px] rounded-full bg-[#C6A76B]/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left details & actions */}
          <div className="lg:col-span-5">
            <SectionHeader
              number="09"
              eyebrow="Get In Touch"
              title={portfolioConfig.contact.heading}
              description={portfolioConfig.contact.supportingText}
              tone="light"
              className="mb-8"
            />

            <div className="space-y-4">
              <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${portfolioConfig.socials.email}`}
                  className="inline-flex items-center gap-3 text-sm sm:text-base text-[#F6F3FB] hover:text-[#E8CF9A] transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-[#C6A76B] shrink-0" />
                  <span className="truncate">{portfolioConfig.socials.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-mono hover:bg-white/20 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#A9CBB2]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={portfolioConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E6E0F8] text-[#202024] px-5 py-3 text-xs sm:text-sm font-medium hover:bg-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  Connect on LinkedIn
                </a>

                <a
                  href={portfolioConfig.personal.resumeUrl}
                  download={portfolioConfig.personal.resumeFilename}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs sm:text-sm font-medium text-[#F6F3FB] hover:bg-white/10 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>

                {portfolioConfig.socials.github && (
                  <a
                    href={portfolioConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs sm:text-sm font-medium text-[#F6F3FB] hover:bg-white/10 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right functional minimal contact form (Formspree) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 rounded-[2rem] border border-white/12 bg-white/[0.04] backdrop-blur-md p-6 sm:p-9"
          >
            <form
              action={formspreeEndpoint || undefined}
              method="POST"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5"
            >
              {/* Hidden honeypot field for Formspree spam filtering */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: "none" }}
                {...register("_gotcha")}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#CBBFE0] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    {...register("name")}
                    className="w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-[#9A8DB0] focus:border-[#C6A76B] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#F2B5B5]">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#CBBFE0] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    className="w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-[#9A8DB0] focus:border-[#C6A76B] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#F2B5B5]">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#CBBFE0] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Internship, collaboration, or project idea"
                  {...register("subject")}
                  className="w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-[#9A8DB0] focus:border-[#C6A76B] focus:outline-none transition-colors"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-[#F2B5B5]">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#CBBFE0] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me a little about what you're building or looking for..."
                  {...register("message")}
                  className="w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-[#9A8DB0] focus:border-[#C6A76B] focus:outline-none transition-colors resize-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#F2B5B5]">{errors.message.message}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C6A76B] text-[#20182B] px-7 py-3.5 text-sm font-semibold hover:bg-[#D4B87E] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>

              {submitState.status === "success" && (
                <div className="rounded-2xl border border-[#A9CBB2]/40 bg-[#3B5F48]/30 px-4 py-3 flex items-start gap-2.5 text-sm text-[#E5F2E7]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#A9CBB2]" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.status === "error" && (
                <div className="rounded-2xl border border-red-400/40 bg-red-500/20 px-4 py-3 text-sm text-[#FDE8E8]">
                  {submitState.message}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
