"use client";

import { motion } from "framer-motion";
import { achievements, languages } from "@/data/portfolio";

const levelMap: Record<string, number> = {
  Native: 100,
  Fluent: 90,
  Professional: 75,
  Elementary: 45,
};

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
            Achievements
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Certifications and language fluency.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            Credentials that reinforce my security and engineering foundation.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-lg shadow-primary/5"
          >
            <h3 className="text-lg font-semibold text-foreground">Certifications</h3>
            <ul className="mt-4 space-y-4 text-sm text-muted-foreground">
              {achievements.map((item) => (
                <li key={item.title} className="rounded-2xl border border-border/60 bg-background/70 p-4">
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.issuer}</p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-lg shadow-primary/5"
          >
            <h3 className="text-lg font-semibold text-foreground">Languages</h3>
            <div className="mt-5 space-y-4">
              {languages.map((lang) => (
                <div key={lang.language}>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{lang.language}</span>
                    <span>{lang.level}</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-secondary/60">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-primary via-primary/70 to-accent"
                      style={{ width: `${levelMap[lang.level] ?? 60}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
