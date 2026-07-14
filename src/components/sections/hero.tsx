"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, MessageCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ParticleField } from "@/components/ui/particle-field";
import { TypingText } from "@/components/ui/typing-text";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { profile } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/language-context";

const HeroScene = dynamic(() => import("@/components/ui/hero-scene").then((m) => m.HeroScene), {
  ssr: false,
});

export function Hero() {
  const { t } = useLanguage();
  const roles = profile.roleIds.map((id) => t.hero.roles[id]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Aurora glow blobs */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-secondary/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-accent/20 blur-[100px]" />

      <ParticleField />
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <HeroScene />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-sm uppercase tracking-[0.3em] text-primary"
        >
          {profile.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          <span className="text-gradient">Benson Wilfred</span>
          <br />
          Madila
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 flex h-8 items-center justify-center font-mono text-lg text-muted sm:text-xl"
        >
          <TypingText words={roles} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mx-auto mt-6 max-w-2xl text-balance text-muted"
        >
          {t.hero.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#contact"
            className="bg-primary text-white shadow-[0_0_30px_-8px_var(--color-primary)] hover:shadow-[0_0_40px_-6px_var(--color-primary)]"
          >
            {t.hero.hireMe}
          </MagneticButton>
          <MagneticButton
            href="#projects"
            className="border border-card-border bg-card hover:border-primary/50"
          >
            {t.hero.viewProjects}
          </MagneticButton>
          <MagneticButton
            href={profile.resumeUrl}
            className="border border-card-border bg-card hover:border-primary/50"
          >
            <Download size={16} />
            {t.hero.downloadCv}
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          {[
            { href: profile.github, icon: FaGithub, label: "GitHub" },
            { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
            { href: profile.whatsapp, icon: MessageCircle, label: "WhatsApp" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-card-border text-muted transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1, duration: 0.6 }, y: { repeat: Infinity, duration: 1.8, ease: "easeInOut" } }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-muted"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
