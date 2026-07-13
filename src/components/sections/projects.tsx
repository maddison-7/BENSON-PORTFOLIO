import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/data";

const statusStyles: Record<string, string> = {
  Live: "text-success border-success/40 bg-success/10",
  "In Progress": "text-accent border-accent/40 bg-accent/10",
  Completed: "text-primary border-primary/40 bg-primary/10",
};

export function Projects() {
  return (
    <section id="projects" className="relative px-4 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="Real systems, not tutorials — more case studies are on the way."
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
                    {project.status}
                  </span>
                </div>

                <p className="mt-3 flex-1 text-sm text-muted">{project.description}</p>

                {project.tech.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-card-border bg-background/40 px-2.5 py-1 text-xs text-muted"
                      >
                        {t}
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
                      <FaGithub size={14} /> Code
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-muted/50">
                      <FaGithub size={14} /> Repo link coming soon
                    </span>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-primary"
                    >
                      <ExternalLink size={14} /> Live Demo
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
