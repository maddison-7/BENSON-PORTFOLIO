"use client";

import { Cloud, Cpu, Network, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Avatar } from "@/components/ui/avatar";
import { useLanguage } from "@/lib/i18n/language-context";

const focusAreaIcons = {
  softwareEngineering: Cpu,
  cloudDevops: Cloud,
  networking: Network,
  ai: Sparkles,
  cyberSecurity: ShieldCheck,
  teamwork: Users,
} as const;

export function About() {
  const { t } = useLanguage();
  const focusAreaIds = Object.keys(focusAreaIcons) as (keyof typeof focusAreaIcons)[];

  return (
    <section id="about" className="relative px-4 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          description={t.about.description}
        />

        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <Reveal>
            <div className="rounded-2xl border border-card-border bg-card p-6 backdrop-blur-xl sm:p-8">
              <div className="mb-6 flex justify-center sm:justify-start">
                <Avatar />
              </div>
              <p className="text-muted">{t.about.paragraph1}</p>
              <p className="mt-4 text-muted">{t.about.paragraph2}</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {focusAreaIds.map((id, i) => {
              const Icon = focusAreaIcons[id];
              const area = t.about.focusAreas[id];
              return (
                <Reveal key={id} delay={i * 0.06}>
                  <div className="group h-full rounded-2xl border border-card-border bg-card p-5 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-primary/40">
                    <Icon size={20} className="text-primary" />
                    <p className="mt-3 font-display text-sm font-semibold">{area.label}</p>
                    <p className="mt-1 text-xs text-muted">{area.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
