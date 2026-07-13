import { Cloud, Cpu, Network, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { profile, education } from "@/lib/data";

const focusAreas = [
  { icon: Cpu, label: "Software Engineering", description: "Building enterprise-grade, maintainable systems." },
  { icon: Cloud, label: "Cloud & DevOps", description: "Deploying and scaling infrastructure reliably." },
  { icon: Network, label: "Networking & Systems", description: "Configuring and administering enterprise systems." },
  { icon: Sparkles, label: "AI & Automation", description: "Applying LLMs and ML to real-world problems." },
  { icon: ShieldCheck, label: "Cyber Security", description: "Thinking like an attacker to build safer systems." },
  { icon: Users, label: "Teamwork & Leadership", description: "Collaborating across teams to ship outcomes." },
];

export function About() {
  return (
    <section id="about" className="relative px-4 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="About Me"
          title="Turning Information Systems theory into real software"
          description="A snapshot of how I think about problems and what I care about."
        />

        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <Reveal>
            <div className="rounded-2xl border border-card-border bg-card p-6 backdrop-blur-xl sm:p-8">
              <p className="text-muted">
                I&apos;m {profile.name}, a {education.status.toLowerCase()} pursuing a{" "}
                {education.degree} at {education.institution} ({education.graduation}).
                I&apos;m drawn to the full stack of modern computing — from writing the
                application code users interact with, to the cloud infrastructure and
                servers that keep it running, to the security posture that keeps it safe.
              </p>
              <p className="mt-4 text-muted">
                My approach is grounded in problem-solving first: understanding the
                system, the constraints, and the people who&apos;ll use it, then choosing
                the simplest technology that gets the job done well. I&apos;m a continuous
                learner — currently deepening my skills in cloud platforms, DevOps
                practices, and applied AI.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {focusAreas.map((area, i) => (
              <Reveal key={area.label} delay={i * 0.06}>
                <div className="group h-full rounded-2xl border border-card-border bg-card p-5 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-primary/40">
                  <area.icon size={20} className="text-primary" />
                  <p className="mt-3 font-display text-sm font-semibold">{area.label}</p>
                  <p className="mt-1 text-xs text-muted">{area.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
