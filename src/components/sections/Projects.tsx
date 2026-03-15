"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Filter } from "lucide-react";
import { useMemo, useState } from "react";
import { projects } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const categoryKey = (category?: string) => category?.toLowerCase().replace(/\s+/g, "-") ?? "other";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const values = Array.from(new Set(projects.map((project) => project.category)));
    return ["All", ...values];
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((project) => categoryKey(project.category) === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
            Projects
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Selected work with measurable impact.
          </h2>
          <p className="max-w-2xl text-base text-muted-foreground">
            Machine learning, automation, and full-stack products built with a security-first lens.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            <Filter className="h-4 w-4" />
            Filter
          </div>
          {categories.map((category) => {
            const key = categoryKey(category);
            const isActive = (key === "all" && activeCategory === "all") || key === activeCategory;
            return (
              <Button
                key={category}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(key)}
              >
                {category}
              </Button>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {filtered.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <Card className="h-full rounded-3xl border border-border/60 bg-card/70 shadow-lg shadow-primary/5">
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                        {project.category}
                      </p>
                      <CardTitle className="mt-3 text-xl font-semibold text-foreground">
                        {project.title}
                      </CardTitle>
                    </div>
                    <div className="flex items-center gap-2">
                      {project.github ? (
                        <Button asChild variant="outline" size="icon">
                          <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                            <Github className="h-4 w-4" />
                          </a>
                        </Button>
                      ) : null}
                      {project.demo ? (
                        <Button asChild variant="outline" size="icon">
                          <a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live demo">
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      ) : null}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                      Key Features
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2">
                          <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                      Tech Stack
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="rounded-full px-3 py-1 text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
