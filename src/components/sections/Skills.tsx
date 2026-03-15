"use client";

import { motion } from "framer-motion";
import { Code, Cpu, Shield, Sparkles, Users, Workflow } from "lucide-react";
import { skillGroups } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";

const iconMap = {
  cpu: Cpu,
  shield: Shield,
  sparkles: Sparkles,
  code: Code,
  workflow: Workflow,
  users: Users,
} as const;

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
            Skills
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Tools and capabilities I use to ship.
          </h2>
          <p className="max-w-2xl text-base text-muted-foreground">
            A balanced stack across AI automation, machine learning, cybersecurity, and full-stack
            development.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon];
            const coreSkills = group.skills.slice(0, 4);
            const moreSkills = group.skills.slice(4);

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-lg shadow-primary/5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                      {group.title}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-foreground">{group.description}</h3>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border/60 bg-background/70">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                    Core Tools
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {coreSkills.map((skill) => (
                      <Badge key={skill} className="rounded-full px-3 py-1 text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {moreSkills.length > 0 ? (
                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                      Toolbox
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {moreSkills.map((skill) => (
                        <Badge key={skill} variant="outline" className="rounded-full px-3 py-1 text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ) : null}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
