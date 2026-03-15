"use client";

import { motion } from "framer-motion";
import { about } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
              {about.title}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {about.headline}
            </h2>
            <div className="space-y-4 text-base text-muted-foreground">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {about.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-border/60 bg-card/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-lg shadow-primary/5"
            >
              <h3 className="text-lg font-semibold text-foreground">What I deliver</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {about.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="gradient-border rounded-3xl bg-gradient-to-br from-primary/10 via-transparent to-accent/30 p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Engineering Mindset
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                I prioritize security, clarity, and measurable impact. My goal is to ship reliable
                systems that teams can trust, monitor, and iterate on.
              </p>
              <p className="mt-4 text-sm font-semibold text-foreground">
                Motivation: build systems that move people and organizations forward.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
