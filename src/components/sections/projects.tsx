"use client";

import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/language-context";

const statusStyles: Record<string, string> = {
  live: "text-success border-success/40 bg-success/10",
  inProgress: "text-accent border-accent/40 bg-accent/10",
  completed: "text-primary border-primary/40 bg-primary/10",
};

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="relative px-4 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.1}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-card-border bg-card p-6 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-primary/40">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold">{project.title}</h3>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide ${statusStyles[project.status]}`}
                  >
                    {t.projects.statuses[project.status]}
                  </span>
                </div>

                <p className="mt-3 flex-1 text-sm text-muted">
                  {t.projects.items[project.slug as keyof typeof t.projects.items].description}
                </p>

                {project.tech.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-card-border bg-background/40 px-2.5 py-1 text-xs text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex items-center gap-4 text-sm">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-primary"
                    >
                      <FaGithub size={14} /> {t.projects.code}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-muted/50">
                      <FaGithub size={14} /> {t.projects.repoComingSoon}
                    </span>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-primary"
                    >
                      <ExternalLink size={14} /> {t.projects.liveDemo}
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
