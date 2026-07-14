"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience, education } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/language-context";

export function Experience() {
  const { t } = useLanguage();

  const timeline = [
    ...experience.map((e) => ({
      key: e.id,
      icon: Briefcase,
      title: t.experience.items[e.id as keyof typeof t.experience.items].role,
      org: e.org,
      period: e.period,
      description: t.experience.items[e.id as keyof typeof t.experience.items].description,
    })),
    {
      key: "education",
      icon: GraduationCap,
      title: t.education.degree,
      org: education.institution,
      period: t.education.graduation,
      description: t.education.description,
    },
  ];

  return (
    <section id="experience" className="relative px-4 py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow={t.experience.eyebrow} title={t.experience.title} />

        <div className="relative border-l border-card-border pl-8">
          {timeline.map((item, i) => (
            <Reveal key={item.key} delay={i * 0.1} className="relative mb-10 last:mb-0">
              <span className="absolute -left-[2.35rem] flex h-8 w-8 items-center justify-center rounded-full border border-card-border bg-background text-primary">
                <item.icon size={14} />
              </span>
              <div className="rounded-2xl border border-card-border bg-card p-5 backdrop-blur-xl">
                <p className="font-mono text-xs uppercase tracking-widest text-primary">
                  {item.period}
                </p>
                <p className="mt-2 font-display text-lg font-semibold">{item.title}</p>
                <p className="text-sm text-muted">{item.org}</p>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
