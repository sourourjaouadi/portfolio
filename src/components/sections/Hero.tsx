"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown, Download, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hero, siteConfig } from "@/data/portfolio";

const floatTransition = {
  duration: 10,
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "easeInOut",
};

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pb-20 pt-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background to-transparent" />
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <motion.div
          className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.35),transparent_70%)] blur-3xl"
          animate={{ y: [-20, 20], x: [0, 12] }}
          transition={floatTransition}
        />
        <motion.div
          className="absolute right-0 top-10 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.25),transparent_70%)] blur-3xl"
          animate={{ y: [12, -18], x: [0, -10] }}
          transition={{ ...floatTransition, duration: 12 }}
        />
        <motion.div
          className="absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.2),transparent_70%)] blur-3xl"
          animate={{ y: [-10, 18], x: [0, 8] }}
          transition={{ ...floatTransition, duration: 14 }}
        />
        <div className="absolute inset-0 opacity-30 section-grid" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {hero.eyebrow}
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              {siteConfig.title}
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Hi, I am {siteConfig.name}.
              <span className="block text-primary">{hero.headline}</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {hero.subhead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary">
              {siteConfig.availability}
            </span>
            <span className="rounded-full border border-border/70 bg-card/70 px-4 py-2 text-xs font-medium text-muted-foreground">
              {siteConfig.location}
            </span>
            <span className="rounded-full border border-border/70 bg-card/70 px-4 py-2 text-xs font-medium text-muted-foreground">
              Always shipping. Always learning.
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="#projects" scroll={false} className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">
                View Projects
              </Button>
            </Link>
            <Link href="#contact" scroll={false} className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                <Mail className="mr-2 h-4 w-4" />
                Contact
              </Button>
            </Link>
            <a href={siteConfig.cv} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </Button>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex flex-col gap-6"
        >
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-lg shadow-primary/5 backdrop-blur"
          >
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Focus Snapshot
            </h2>
            <div className="mt-6 space-y-4">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-border/50 bg-background/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-foreground">{stat.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="rounded-3xl border border-border/60 bg-gradient-to-br from-primary/10 via-transparent to-accent/30 p-6"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              Core Traits
            </p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
                Security-first delivery with measurable outcomes.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
                Automation workflows designed for scale and resilience.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
                Rapid prototyping with production-grade discipline.
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="mt-12 flex justify-center"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-muted-foreground">
          Scroll
          <ArrowDown className="h-4 w-4" />
        </div>
      </motion.div>
    </section>
  );
}
