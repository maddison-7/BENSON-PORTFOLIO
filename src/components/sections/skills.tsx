"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/language-context";

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative px-4 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          description={t.skills.description}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.categoryId} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-2xl border border-card-border bg-card p-6 backdrop-blur-xl transition-colors hover:border-primary/40">
                <p className="font-display text-sm font-semibold text-primary">
                  {t.skills.categories[group.categoryId as keyof typeof t.skills.categories]}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-card-border bg-background/40 px-3 py-1 text-xs text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
