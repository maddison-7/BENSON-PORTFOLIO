import { Briefcase, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience, education } from "@/lib/data";

const timeline = [
  ...experience.map((e) => ({
    icon: Briefcase,
    title: e.role,
    org: e.org,
    period: e.period,
    description: e.description,
  })),
  {
    icon: GraduationCap,
    title: education.degree,
    org: education.institution,
    period: education.graduation,
    description: `${education.status} — building a foundation in enterprise systems, databases, and software engineering.`,
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative px-4 py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Experience & Education"
          title="Where I've learned and worked"
        />

        <div className="relative border-l border-card-border pl-8">
          {timeline.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1} className="relative mb-10 last:mb-0">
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
