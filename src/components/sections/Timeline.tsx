"use client";

import { Calendar, GraduationCap, LucideIcon, ShieldCheck, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { timeline } from "@/data/portfolio";

const iconMap: Record<
  "education" | "experience" | "hackathon" | "certification",
  LucideIcon
> = {
  education: GraduationCap,
  experience: ShieldCheck,
  hackathon: Trophy,
  certification: Calendar,
};

export function Timeline() {
  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
            Experience & Education
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Timeline of leadership, education, and community impact.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            Roles, academic milestones, and initiatives that shape my engineering practice.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-5 top-0 h-full w-px bg-border/60" />
          <div className="space-y-8 pl-12">
            {timeline.map((item, index) => {
              const Icon = iconMap[item.type];
              return (
                <motion.div
                  key={`${item.title}-${index}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <span className="absolute -left-10 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-card/80 text-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-lg shadow-primary/5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                        <p className="text-sm font-medium text-muted-foreground">{item.subtitle}</p>
                        {item.location ? (
                          <p className="text-xs text-muted-foreground">{item.location}</p>
                        ) : null}
                      </div>
                      <span className="inline-flex items-center rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs font-semibold text-muted-foreground">
                        {item.date}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex gap-2">
                          <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-primary" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
