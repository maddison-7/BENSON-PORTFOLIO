"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { profile } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/language-context";

type ContactForm = { name: string; email: string; message: string };

type SubmitState = "idle" | "loading" | "success" | "error";

export function Contact() {
  const { t } = useLanguage();
  const [state, setState] = useState<SubmitState>("idle");

  const contactSchema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, t.contact.validation.name),
        email: z.string().email(t.contact.validation.email),
        message: z.string().min(10, t.contact.validation.message),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactForm) => {
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS environment variables are not configured.");
      setState("error");
      return;
    }

    setState("loading");
    try {
      await emailjs.send(
        serviceId,
        templateId,
        { from_name: data.name, from_email: data.email, message: data.message },
        { publicKey }
      );
      setState("success");
      reset();
    } catch (err) {
      console.error(err);
      setState("error");
    }
  };

  return (
    <section id="contact" className="relative px-4 py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="grid gap-8 md:grid-cols-5">
          <Reveal className="md:col-span-2">
            <div className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-card-border bg-card p-6 backdrop-blur-xl">
              <div className="space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
                >
                  <Mail size={16} /> {profile.email}
                </a>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
                >
                  <FaGithub size={16} /> GitHub
                </a>
              </div>
              <p className="text-xs text-muted">{profile.location}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 rounded-2xl border border-card-border bg-card p-6 backdrop-blur-xl"
            >
              <div>
                <input
                  {...register("name")}
                  placeholder={t.contact.namePlaceholder}
                  className="w-full rounded-xl border border-card-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                )}
              </div>

              <div>
                <input
                  {...register("email")}
                  placeholder={t.contact.emailPlaceholder}
                  className="w-full rounded-xl border border-card-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                )}
              </div>

              <div>
                <textarea
                  {...register("message")}
                  placeholder={t.contact.messagePlaceholder}
                  rows={5}
                  className="w-full resize-none rounded-xl border border-card-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={state === "loading"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                {state === "loading" ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Send size={16} />
                )}
                {state === "loading" ? t.contact.sending : t.contact.send}
              </button>

              {state === "success" && (
                <p className="text-sm text-success">{t.contact.success}</p>
              )}
              {state === "error" && (
                <p className="text-sm text-red-400">
                  {t.contact.error} {profile.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
